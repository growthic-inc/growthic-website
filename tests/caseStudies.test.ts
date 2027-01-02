import http from "node:http";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getCaseStudies, getCaseStudyBySlug, getTestimonials } from "@/lib/wordpress";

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
});
