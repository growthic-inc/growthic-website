import http from "node:http";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/headers", () => ({
  draftMode: async () => ({ isEnabled: false }),
  cookies: async () => ({ get: () => undefined }),
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("NEXT_NOT_FOUND");
  },
  permanentRedirect: (target: string) => {
    throw new Error(`NEXT_REDIRECT:${target}`);
  },
}));

import {
  getCaseStudies,
  getCaseStudyBySlug,
  getHomepageCaseStudies,
  getTestimonials,
} from "@/lib/wordpress";
import sitemap from "@/app/sitemap";
import OurWorkPage from "@/app/our-work/page";
import { generateMetadata as generateOurWorkMetadata } from "@/app/our-work/[slug]/page";

type RouteHandler = (
  req: http.IncomingMessage,
  res: http.ServerResponse,
  url: URL
) => void;

let server: http.Server;
let baseUrl = "";
let activeHandler: RouteHandler = (_req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end("[]");
};

beforeAll(async () => {
  server = http.createServer((req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);
    activeHandler(req, res, url);
  });
  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve());
  });
  const addr = server.address();
  if (!addr || typeof addr === "string") {
    throw new Error("Failed to bind local case study stub server");
  }
  baseUrl = `http://127.0.0.1:${addr.port}`;
});

beforeEach(() => {
  delete process.env.WORDPRESS_API_URL;
  delete process.env.NEXT_PUBLIC_WORDPRESS_URL;
  delete process.env.WORDPRESS_PREVIEW_SECRET;
});

afterEach(() => {
  delete process.env.WORDPRESS_API_URL;
  delete process.env.NEXT_PUBLIC_WORDPRESS_URL;
  delete process.env.WORDPRESS_PREVIEW_SECRET;
  vi.restoreAllMocks();
});

afterAll(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

function installWpCaseStudyStub(caseStudiesPayload: unknown[], draftItem?: unknown) {
  activeHandler = (_req, res, url) => {
    if (url.pathname === "/wp-json/wp/v2/case-studies") {
      const slug = url.searchParams.get("slug");
      res.writeHead(200, { "Content-Type": "application/json" });
      if (slug) {
        const matched = caseStudiesPayload.filter(
          (item) => (item as { slug?: string }).slug === slug
        );
        res.end(JSON.stringify(matched));
      } else {
        res.end(JSON.stringify(caseStudiesPayload));
      }
      return;
    }
    if (url.pathname === "/wp-json/wp/v2/posts") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end("[]");
      return;
    }
    if (url.pathname === "/wp-json/wp/v2/awsm_job_openings") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end("[]");
      return;
    }
    if (url.pathname === "/wp-json/wp/v2/media") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end("[]");
      return;
    }
    if (url.pathname === "/wp-json/growthic/v1/preview") {
      if (draftItem) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify(draftItem));
      } else {
        res.writeHead(404);
        res.end("not found");
      }
      return;
    }
    res.writeHead(404);
    res.end("[]");
  };
}

describe("case studies WordPress source switch, aliases, field coverage, and drafts", () => {
  it("merges placement/artwork onto curated record when use_wp_full_source is OFF (default)", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    installWpCaseStudyStub([
      {
        id: 210,
        slug: "ankur-aggarwal",
        status: "publish",
        title: { rendered: "WP Draft Headline Should Be Ignored When Flag Off" },
        placement: {
          has_config: true,
          use_wp_full_source: false,
          show_on_homepage: true,
          homepage_order: 2,
          homepage_image: "https://cms.example/wp-content/uploads/ankur-hp.jpg",
          our_work_image: "https://cms.example/wp-content/uploads/ankur-ow.jpg",
        },
        case_study_data: {
          hero_metric: "99x",
          aliases: ["ankur", "crystal-md"],
        },
      },
    ]);

    const studies = await getCaseStudies();
    const ankur = studies.find((s) => s.slug === "ankur-aggarwal");
    expect(ankur).toBeDefined();
    expect(ankur?.useWordPressSource).toBe(false);
    // Curated text stays intact when switch is OFF
    expect(ankur?.title).toBe("Ankur Aggarwal : Crystal Crop Protection");
    expect(ankur?.metrics).toBe("30x");
    // Placement and media overrides merge cleanly
    expect(ankur?.homepageOrder).toBe(2);
    expect(ankur?.homepageImage).toBe("https://cms.example/wp-content/uploads/ankur-hp.jpg");
    expect(ankur?.ourWorkImage).toBe("https://cms.example/wp-content/uploads/ankur-ow.jpg");
  });

  it("renders full WordPress record when use_wp_full_source is ON and preserves aliases including kiwi '65'", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    installWpCaseStudyStub([
      // Legacy test entry 65 should still be skipped
      {
        id: 65,
        slug: "legacy-test-65",
        status: "publish",
        title: { rendered: "Legacy Test 65" },
      },
      {
        id: 311,
        slug: "kiwi",
        status: "publish",
        title: { rendered: "Kiwi &#8211; Full CMS Edition &amp; ORM" },
        placement: {
          has_config: true,
          use_wp_full_source: true,
          show_on_homepage: false,
          homepage_order: 9,
        },
        case_study_data: {
          use_wp_full_source: true,
          aliases: ["65", "kiwi-orm", "gokiwi"],
          headline: "Edited Headline From WordPress",
          subtitle: "Edited Subtitle From WP",
          category: "Social &amp; ORM",
          hero_metric: "140K",
          hero_metric_label: "Reddit Views",
          chart_title: "Kiwi Curve",
          chart_subtitle: "Monthly view velocity",
          chart_points: [
            { month: "Jan", value: 10 },
            { month: "Feb", value: 30, label: "Peak" },
          ],
          post_screenshots: [
            {
              title: "Thread 1",
              bucket: "Community ORM",
              metric: "+40% clicks",
              fit: "contain",
              image: "https://cms.example/thread-1.png",
            },
          ],
          before_after: [{ metric: "Reach", before: "0", after: "140K" }],
          transformation_steps: [{ step: "01", title: "Audit", description: "Thread mapping" }],
          speaking_photos: ["https://cms.example/stage-1.jpg"],
          podcast_covers: [
            {
              episode: "Ep 1",
              title: "Panel &#8212; India Fintech",
              guest: "Growthic",
              image: "https://cms.example/pod.jpg",
            },
          ],
          social_comments: [
            { author: "Amit", role: "Founder", comment: "Super helpful!", likes: "12" },
          ],
        },
      },
    ]);

    const studies = await getCaseStudies();
    const kiwi = studies.find((s) => s.slug === "kiwi");
    expect(kiwi).toBeDefined();
    expect(kiwi?.useWordPressSource).toBe(true);
    expect(kiwi?.title).toBe("Kiwi \u2013 Full CMS Edition & ORM");
    expect(kiwi?.headline).toBe("Edited Headline From WordPress");
    expect(kiwi?.category).toBe("Social & ORM");
    expect(kiwi?.chartSubtitle).toBe("Monthly view velocity");
    expect(kiwi?.postScreenshots?.[0]?.metric).toBe("+40% clicks");
    expect(kiwi?.postScreenshots?.[0]?.fit).toBe("contain");
    expect(kiwi?.beforeAfter?.[0]).toEqual({ metric: "Reach", before: "0", after: "140K" });
    expect(kiwi?.transformationSteps?.[0]?.title).toBe("Audit");
    expect(kiwi?.speakingPhotos).toEqual(["https://cms.example/stage-1.jpg"]);
    expect(kiwi?.podcastCovers?.[0]?.title).toBe("Panel \u2014 India Fintech");
    expect(kiwi?.socialComments?.[0]?.likes).toBe("12");

    // Verify alias '65' resolves to published Kiwi WP record while test post ID 65 is skipped
    const viaAlias = await getCaseStudyBySlug("65");
    expect(viaAlias?.slug).toBe("kiwi");
    expect(viaAlias?.id).toBe("311");
    expect(viaAlias?.headline).toBe("Edited Headline From WordPress");
  });

  it("does not invent fake metrics, years, or fallback images when WordPress fields are blank", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    installWpCaseStudyStub([
      {
        id: 401,
        slug: "brand-new-minimal-study",
        status: "publish",
        title: { rendered: "Minimal Real Study" },
        placement: { use_wp_full_source: true },
        case_study_data: {
          use_wp_full_source: true,
          post_1_title: "Real Post Without Screenshot",
        },
      },
    ]);

    const cs = await getCaseStudyBySlug("brand-new-minimal-study");
    expect(cs).not.toBeNull();
    expect(cs?.metrics).toBe("");
    expect(cs?.heroMetricLabel).toBeUndefined();
    expect(cs?.year).toBeUndefined();
    expect(cs?.image).toBe("");
    expect(cs?.postScreenshots?.[0]?.image).toBe("");
  });

  it("ignores draft items in public queries and resolves them only via draft preview", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    process.env.WORDPRESS_PREVIEW_SECRET = "preview-test-secret-1234";

    installWpCaseStudyStub(
      [
        {
          id: 501,
          slug: "unpublished-draft",
          status: "draft",
          title: { rendered: "Hidden Draft" },
        },
      ],
      {
        id: 501,
        slug: "unpublished-draft",
        status: "draft",
        title: { rendered: "Previewed Draft" },
        case_study_data: { headline: "Draft Headline" },
      }
    );

    const publicList = await getCaseStudies();
    expect(publicList.some((s) => s.slug === "unpublished-draft")).toBe(false);

    const preview = await getCaseStudyBySlug("unpublished-draft", { draft: true, draftId: "501" });
    expect(preview).not.toBeNull();
    expect(preview?.title).toBe("Previewed Draft");
    expect(preview?.headline).toBe("Draft Headline");
  });

  it("keeps the 7 curated testimonials merged with decoded WP testimonials without hardcoding test ID 52", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    activeHandler = (_req, res, url) => {
      if (url.pathname === "/wp-json/wp/v2/testimonials") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify([
            {
              id: 700,
              title: { rendered: "Custom Client &#8211; Live" },
              acf: {
                quote: "Great results &amp; speed.",
                author_name: "Priya &#39;Nair&#39;",
                author_role: "VP Growth",
                company: "ScaleOps",
              },
            },
          ])
        );
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end("[]");
    };

    const items = await getTestimonials();
    expect(items).toHaveLength(8);
    expect(items[0].author).toBe("Priya 'Nair'");
    expect(items[0].quote).toBe("Great results & speed.");
  });

  it("enforces native seo_noindex in both source modes, with and without ACF defaults, and filters robots/sitemap/our-work", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;

    // 1. Flag ON + ACF active (ACF outputs seo_noindex: false, blank strings, null images)
    installWpCaseStudyStub([
      {
        id: 210,
        slug: "ankur-aggarwal",
        status: "publish",
        has_native_data: true,
        title: { rendered: "Ankur Aggarwal" },
        placement: {
          has_config: true,
          use_wp_full_source: true,
          show_on_homepage: true,
          homepage_order: 1,
        },
        case_study_data: {
          use_wp_full_source: true,
          seo_noindex: true,
          headline: "Hidden Study",
          hero_metric: "30x",
          client_name: "Ankur Aggarwal",
        },
        acf: {
          headline: "",
          hero_image: null,
          seo_noindex: false,
        },
      },
      // 2. Flag OFF + NO ACF output: native seo_noindex must still apply
      {
        id: 211,
        slug: "arjun-vaidya",
        status: "publish",
        has_native_data: true,
        title: { rendered: "Arjun Vaidya" },
        placement: {
          has_config: true,
          use_wp_full_source: false,
          show_on_homepage: true,
          homepage_order: 2,
        },
        case_study_data: {
          seo_noindex: true,
        },
      },
      // 3. Flag OFF + ACF active (ACF says seo_noindex: false, native says true; plus inverse check)
      {
        id: 212,
        slug: "sasha-tan",
        status: "publish",
        has_native_data: true,
        title: { rendered: "Sasha Tan" },
        placement: {
          has_config: true,
          use_wp_full_source: false,
          show_on_homepage: true,
          homepage_order: 3,
        },
        case_study_data: {
          seo_noindex: true,
        },
        acf: {
          seo_noindex: false,
        },
      },
      // 4. Native unticked (false) must override stale ACF true when has_native_data is true
      {
        id: 213,
        slug: "yubha",
        status: "publish",
        has_native_data: true,
        title: { rendered: "Yubha" },
        placement: {
          has_config: true,
          use_wp_full_source: false,
          show_on_homepage: true,
          homepage_order: 4,
        },
        case_study_data: {
          seo_noindex: false,
        },
        acf: {
          seo_noindex: true,
        },
      },
    ]);

    const studies = await getCaseStudies();
    expect(studies.find((s) => s.slug === "ankur-aggarwal")?.noindex).toBe(true);
    expect(studies.find((s) => s.slug === "arjun-vaidya")?.noindex).toBe(true);
    expect(studies.find((s) => s.slug === "sasha-tan")?.noindex).toBe(true);
    expect(studies.find((s) => s.slug === "yubha")?.noindex).toBe(false);

    // Page robots metadata
    const hiddenMeta = await generateOurWorkMetadata({
      params: Promise.resolve({ slug: "ankur-aggarwal" }),
    });
    expect(hiddenMeta.robots).toMatchObject({ index: false, follow: false });

    const visibleMeta = await generateOurWorkMetadata({
      params: Promise.resolve({ slug: "yubha" }),
    });
    expect(visibleMeta.robots).toMatchObject({ index: true, follow: true });

    // Sitemap excludes all three noindex studies, keeps visible study
    const mapEntries = await sitemap();
    const mapUrls = mapEntries.map((e) => e.url);
    expect(mapUrls.some((u) => u.endsWith("/our-work/ankur-aggarwal"))).toBe(false);
    expect(mapUrls.some((u) => u.endsWith("/our-work/arjun-vaidya"))).toBe(false);
    expect(mapUrls.some((u) => u.endsWith("/our-work/sasha-tan"))).toBe(false);
    expect(mapUrls.some((u) => u.endsWith("/our-work/yubha"))).toBe(true);

    // Homepage excludes noindex studies
    const homepageList = await getHomepageCaseStudies(3);
    expect(homepageList.some((s) => s.slug === "ankur-aggarwal")).toBe(false);
    expect(homepageList.some((s) => s.slug === "arjun-vaidya")).toBe(false);
    expect(homepageList.some((s) => s.slug === "yubha")).toBe(true);

    // /our-work page initialProjects excludes noindex studies
    const ourWorkEl = await OurWorkPage();
    const children = (
      ourWorkEl.props as {
        children: Array<{ props?: { initialProjects?: Array<{ slug: string }> } }>;
      }
    ).children;
    const clientChild = children.find((child) => Boolean(child?.props?.initialProjects));
    const listedSlugs = (clientChild?.props?.initialProjects || []).map((p) => p.slug);
    expect(listedSlugs).not.toContain("ankur-aggarwal");
    expect(listedSlugs).not.toContain("arjun-vaidya");
    expect(listedSlugs).not.toContain("sasha-tan");
    expect(listedSlugs).toContain("yubha");
  });

  it("uses native _growthic_cs_data as single source of truth over ACF while preserving ACF-only legacy fallback", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    installWpCaseStudyStub([
      {
        id: 220,
        slug: "native-blanks-win",
        status: "publish",
        has_native_data: true,
        title: { rendered: "Native Wins" },
        placement: {
          has_config: true,
          use_wp_full_source: true,
        },
        case_study_data: {
          headline: "Native Headline",
          subtitle: "",
          hero_metric: "",
          year: "",
          hero_image: "",
          seo_noindex: false,
        },
        acf: {
          headline: "Stale ACF Headline",
          subtitle: "Stale ACF Subtitle Must Be Ignored",
          hero_metric: "999x",
          year: "2024",
          hero_image: "https://cms.example/stale-acf-hero.jpg",
          seo_noindex: true,
        },
      },
      {
        id: 221,
        slug: "legacy-acf-only",
        status: "publish",
        has_native_data: false,
        title: { rendered: "Legacy ACF Entry" },
        placement: {
          has_config: false,
          use_wp_full_source: true,
        },
        case_study_data: {
          headline: "",
          subtitle: "",
          seo_noindex: false,
        },
        acf: {
          headline: "Legacy Headline From ACF",
          subtitle: "Legacy Subtitle From ACF",
          hero_metric: "42%",
          seo_noindex: true,
        },
      },
    ]);

    const nativeStudy = await getCaseStudyBySlug("native-blanks-win");
    expect(nativeStudy?.headline).toBe("Native Headline");
    expect(nativeStudy?.subtitle).toBeUndefined();
    expect(nativeStudy?.metrics).toBe("");
    expect(nativeStudy?.year).toBeUndefined();
    expect(nativeStudy?.image).toBe("");
    expect(nativeStudy?.noindex).toBe(false);

    const legacyStudy = await getCaseStudyBySlug("legacy-acf-only");
    expect(legacyStudy?.headline).toBe("Legacy Headline From ACF");
    expect(legacyStudy?.subtitle).toBe("Legacy Subtitle From ACF");
    expect(legacyStudy?.metrics).toBe("42%");
    expect(legacyStudy?.noindex).toBe(true);
  });

  it("keeps cleared case study & testimonial images removed, and preserves curated fallback when source flag is OFF", async () => {
    process.env.WORDPRESS_API_URL = baseUrl;
    installWpCaseStudyStub([
      {
        id: 230,
        slug: "ankur-aggarwal",
        status: "publish",
        has_native_data: true,
        title: { rendered: "Ankur Cleared When ON" },
        placement: {
          has_config: true,
          use_wp_full_source: true,
          our_work_image: "https://cms.example/ankur-ow.png",
          homepage_image: "https://cms.example/ankur-hp.png",
        },
        case_study_data: {
          hero_image: "",
          client_avatar: "https://cms.example/ankur-avatar.png",
          analytics_screenshot: "https://cms.example/ankur-analytics.png",
        },
        _embedded: {
          "wp:featuredmedia": [{ source_url: "https://cms.example/old-featured.png" }],
        },
      },
      {
        id: 231,
        slug: "arjun-vaidya",
        status: "publish",
        has_native_data: true,
        title: { rendered: "Arjun Cleared When OFF" },
        placement: {
          has_config: true,
          use_wp_full_source: false,
          our_work_image: "",
          homepage_image: "",
        },
        case_study_data: {
          hero_image: "",
        },
        _embedded: {
          "wp:featuredmedia": [{ source_url: "https://cms.example/old-featured-arjun.png" }],
        },
      },
    ]);

    const studies = await getCaseStudies();
    const ankur = studies.find((s) => s.slug === "ankur-aggarwal");
    const arjun = studies.find((s) => s.slug === "arjun-vaidya");
    // When ON, cleared hero_image stays removed ("") despite featuredmedia / placement / avatar
    expect(ankur?.image).toBe("");
    // When OFF, cleared hero_image falls back to curated base.image, and cleared placement fields stay undefined so UI falls back cleanly to base.image
    expect(arjun?.image).toBe("/images/case-studies/arjun-vaidya/hero.png");
    expect(arjun?.ourWorkImage).toBeUndefined();
    expect(arjun?.ourWorkImage || arjun?.image).toBe("/images/case-studies/arjun-vaidya/hero.png");

    // Testimonials: cleared native avatar (null) must NOT fall back to _embedded featuredmedia
    activeHandler = (_req, res, url) => {
      if (url.pathname === "/wp-json/wp/v2/testimonials") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(
          JSON.stringify([
            {
              id: 701,
              has_native_data: true,
              acf: {
                quote: "Removed photo stays removed.",
                author_name: "Custom Client One",
                author_role: "Founder",
                company: "Acme",
                avatar: null,
              },
              _embedded: {
                "wp:featuredmedia": [{ source_url: "https://cms.example/stale-featured-avatar.jpg" }],
              },
            },
          ])
        );
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end("[]");
    };

    const testimonials = await getTestimonials();
    const custom = testimonials.find((t) => t.author === "Custom Client One");
    expect(custom).toBeDefined();
    expect(custom?.avatar).toBeUndefined();
  });
});
