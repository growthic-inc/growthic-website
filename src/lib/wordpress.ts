import {
  BlogPost,
  ServiceItem,
  CaseStudyItem,
  TestimonialItem,
  FaqItem,
  JobPosting,
  StatItem,
  ApproachPillar,
  PostScreenshotItem,
  ChartDataPoint,
} from "./types";
import {
  blogPostsData,
  servicesData,
  caseStudiesData,
  testimonialsData,
  faqsData,
  mockJobPostings,
} from "./mockData";

const RAW_WP_URL =
  process.env.WORDPRESS_API_URL ||
  process.env.NEXT_PUBLIC_WORDPRESS_URL ||
  "";

// Normalize URL (strip trailing slashes and /wp-json)
const WP_BASE_URL = RAW_WP_URL.replace(/\/wp-json\/?$/, "").replace(/\/$/, "");

/**
 * 1. Blog Posts Fetcher
 */
export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!WP_BASE_URL) return blogPostsData;

  try {
    const res = await fetch(`${WP_BASE_URL}/wp-json/wp/v2/posts?_embed&per_page=20`, {
      next: { revalidate: 60, tags: ["post"] },
    });
    if (!res.ok) throw new Error(`WP posts returned status ${res.status}`);
    const posts = await res.json();
    if (!Array.isArray(posts) || posts.length === 0) return blogPostsData;

    return posts.map((post: any) => ({
      id: String(post.id),
      title: post.title?.rendered || "Untitled",
      slug: post.slug,
      excerpt: post.excerpt?.rendered?.replace(/<[^>]+>/g, "").trim() || "",
      content: post.content?.rendered || "",
      coverImage:
        post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
        "https://framerusercontent.com/images/l3Izv6WZLn9zodZjq0rIFfkkZA.png?width=1264&height=679",
      author: post._embedded?.author?.[0]?.name || "Growthic Team",
      date: new Date(post.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      readTime: "5 min read",
      category: "Insights",
      yoast: post.yoast_head_json || null,
    }));
  } catch (err) {
    console.warn("WordPress getBlogPosts fetch failed, using fallback:", err);
    return blogPostsData;
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.slug === slug) || null;
}

/**
 * 2. Services Fetcher
 */
export async function getServices(): Promise<ServiceItem[]> {
  if (!WP_BASE_URL) return servicesData;

  try {
    const res = await fetch(`${WP_BASE_URL}/wp-json/wp/v2/services?_embed&per_page=20`, {
      next: { revalidate: 60, tags: ["services"] },
    });
    if (!res.ok) throw new Error(`WP services returned status ${res.status}`);
    const items = await res.json();
    if (!Array.isArray(items) || items.length === 0) return servicesData;

    return items.map((item: any, idx: number) => ({
      id: String(item.id),
      number: item.acf?.service_number || String(idx + 1).padStart(2, "0"),
      title: item.title?.rendered || "Service",
      slug: item.slug,
      tagline: item.acf?.best_for || "",
      description:
        item.content?.rendered?.replace(/<[^>]+>/g, "").trim() ||
        item.excerpt?.rendered?.replace(/<[^>]+>/g, "").trim() ||
        "",
      iconName: "Sparkles",
      features: Array.isArray(item.acf?.bento_cards)
        ? item.acf.bento_cards.map((b: any) => b.title || "")
        : [],
    }));
  } catch (err) {
    console.warn("WordPress getServices fetch failed, using fallback:", err);
    return servicesData;
  }
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  const services = await getServices();
  return services.find((s) => s.slug === slug) || null;
}

let mediaCache: Map<number, string> = new Map();
let mediaCacheTime = 0;

async function getMediaMap(): Promise<Map<number, string>> {
  if (!WP_BASE_URL) return mediaCache;
  const now = Date.now();
  // Cache for 30s in-memory
  if (mediaCache.size > 0 && now - mediaCacheTime < 30000) {
    return mediaCache;
  }

  try {
    const res = await fetch(`${WP_BASE_URL}/wp-json/wp/v2/media?per_page=100&_fields=id,source_url`, {
      next: { revalidate: 60, tags: ["media"] },
    });
    if (res.ok) {
      const items = await res.json();
      if (Array.isArray(items)) {
        const map = new Map<number, string>();
        for (const m of items) {
          if (m.id && m.source_url) {
            map.set(Number(m.id), String(m.source_url));
          }
        }
        mediaCache = map;
        mediaCacheTime = now;
      }
    }
  } catch (e) {
    console.warn("Failed to fetch WordPress media map:", e);
  }
  return mediaCache;
}

function resolveImageUrl(val: any, mediaMap?: Map<number, string>): string {
  if (!val) return "";
  if (typeof val === "string") {
    const trimmed = val.trim();
    if (/^\d+$/.test(trimmed) && mediaMap) {
      const resolved = mediaMap.get(Number(trimmed));
      if (resolved) return resolved;
    }
    return val;
  }
  if (typeof val === "number" && mediaMap) {
    return mediaMap.get(val) || "";
  }
  if (typeof val === "object") {
    if (val.url) return val.url;
    if (val.source_url) return val.source_url;
    if (val.id && mediaMap) {
      return mediaMap.get(Number(val.id)) || "";
    }
  }
  return "";
}

function parseChartData(raw: any): ChartDataPoint[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed;
      } catch {}
    }
    const lines = trimmed.split("\n");
    const points: ChartDataPoint[] = [];
    for (const line of lines) {
      const match = line.match(/^([^:,]+)[:,\t]+([0-9.,]+)(?:\s*\(([^)]+)\))?/);
      if (match) {
        const month = match[1].trim();
        const value = parseFloat(match[2].replace(/,/g, ""));
        const label = match[3]?.trim();
        if (!isNaN(value)) {
          points.push({ month, value, label });
        }
      }
    }
    return points;
  }
  return [];
}

function cleanCaseStudyContent(rawHtml: string): string {
  if (!rawHtml) return "";
  // Strip out redundant WordPress Post Title blocks (e.g. <h2 class="wp-block-post-title">...</h2>)
  let cleaned = rawHtml.replace(/<h[1-6][^>]*class="[^"]*wp-block-post-title[^"]*"[^>]*>.*?<\/h[1-6]>/gi, "");
  // Strip out empty Gutenberg paragraph blocks
  cleaned = cleaned.replace(/<p[^>]*class="[^"]*wp-block-paragraph[^"]*"[^>]*>\s*<\/p>/gi, "");
  cleaned = cleaned.replace(/<p>\s*<\/p>/gi, "");
  return cleaned.trim();
}

function mapWordPressCaseStudy(item: any, mediaMap?: Map<number, string>): CaseStudyItem {
  const acf = item.acf || {};

  // 1. Legacy Stats (up to 3)
  const legacyStats: StatItem[] = [];
  for (let i = 1; i <= 3; i++) {
    const val = acf[`legacy_stat_${i}_val`];
    const lbl = acf[`legacy_stat_${i}_lbl`];
    if (val && lbl) legacyStats.push({ value: val, label: lbl });
  }

  // 2. Challenge Baseline Stats (up to 3)
  const challengeStats: StatItem[] = [];
  for (let i = 1; i <= 3; i++) {
    const val = acf[`challenge_stat_${i}_val`];
    const lbl = acf[`challenge_stat_${i}_lbl`];
    if (val && lbl) challengeStats.push({ value: val, label: lbl });
  }

  // 3. Objective Bullets
  const objectiveBullets: string[] = [];
  for (let i = 1; i <= 5; i++) {
    const b = acf[`objective_bullet_${i}`];
    if (b) objectiveBullets.push(b);
  }

  // 4. Strategic Pillars (Dynamic 1 to 6)
  const approachPillars: ApproachPillar[] = [];
  for (let i = 1; i <= 6; i++) {
    const title = acf[`pillar_${i}_title`];
    const desc = acf[`pillar_${i}_desc`];
    if (title) {
      approachPillars.push({
        number: String(i).padStart(2, "0"),
        title,
        description: desc || "",
      });
    }
  }

  // 5. Post Proof Screenshots (1 to 4)
  const postScreenshots: PostScreenshotItem[] = [];
  for (let i = 1; i <= 4; i++) {
    const img = resolveImageUrl(acf[`post_${i}_image`], mediaMap);
    const title = acf[`post_${i}_title`];
    if (img || title) {
      postScreenshots.push({
        title: title || `Post Proof ${i}`,
        bucket: acf[`post_${i}_bucket`] || "Execution Proof",
        image: img || "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
        impressions: acf[`post_${i}_impressions`],
        comments: acf[`post_${i}_comments`],
        reposts: acf[`post_${i}_reposts`],
      });
    }
  }

  // 6. Results Bento KPI Stats (up to 6)
  const resultsStats: StatItem[] = [];
  for (let i = 1; i <= 6; i++) {
    const val = acf[`result_stat_${i}_val`];
    const lbl = acf[`result_stat_${i}_lbl`];
    const sub = acf[`result_stat_${i}_sub`];
    if (val && lbl) {
      resultsStats.push({ value: val, label: lbl, subtext: sub || "" });
    }
  }

  // 7. Chart / Analytics Image Screenshot & Media Images
  const analyticsScreenshot = resolveImageUrl(acf.analytics_screenshot, mediaMap);
  const clientAvatar = resolveImageUrl(acf.client_avatar, mediaMap);
  const heroImageAcf = resolveImageUrl(acf.hero_image, mediaMap);
  const featuredMediaUrl = item._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  // 8. Chart Data Points
  const chartData = parseChartData(acf.chart_data_json);

  // Clean fallback for untitled posts (e.g. if post title was left blank in WP)
  const rawTitle = item.title?.rendered?.trim();
  const displayTitle =
    rawTitle && rawTitle !== "(no title)" && rawTitle !== "Auto Draft"
      ? rawTitle
      : acf.client_name
      ? acf.client_name
      : acf.headline || "Case Study";

  const headline = acf.headline || (displayTitle !== "Case Study" ? displayTitle : "Selected Work");

  // Determine primary showcase graphic:
  // 1. Explicit hero_image ACF field (if set)
  // 2. WP Featured Media (if set)
  // 3. Client Avatar / Uploaded brand graphic
  // 4. Analytics screenshot
  // 5. Default Framer high-res image
  const showcaseImage =
    heroImageAcf ||
    featuredMediaUrl ||
    clientAvatar ||
    analyticsScreenshot ||
    "https://framerusercontent.com/images/ktcimUvwboXOgQi2AvOrS6Bj760.jpg?width=1600&height=1200";

  return {
    id: String(item.id),
    slug: item.slug || String(item.id),
    title: displayTitle,
    headline,
    subtitle: acf.subtitle || acf.category || acf.client_name || "Growth Story",
    category: acf.category || "Client Success",
    year: acf.year || "2026",
    image: showcaseImage,
    metrics: acf.hero_metric || "+150% Growth",
    heroMetricLabel: acf.hero_metric_label || "Primary Business Impact",
    clientName: acf.client_name || "",
    clientRole: acf.client_role || "",
    clientCompany: acf.client_company || "",
    clientAvatar: clientAvatar || undefined,
    quote: acf.quote || "",
    legacyStats: legacyStats.length > 0 ? legacyStats : undefined,
    challengeTitle: acf.challenge_title || "The Challenge",
    challenge: acf.challenge || "",
    challengeStats: challengeStats.length > 0 ? challengeStats : undefined,
    objectiveTitle: acf.objective_title || "The Objective",
    objectiveText: acf.solution || acf.objective || "",
    objectiveBullets: objectiveBullets.length > 0 ? objectiveBullets : undefined,
    approachTitle: acf.approach_title || "Growthic's Strategic Approach",
    approachPillars: approachPillars.length > 0 ? approachPillars : undefined,
    postProofEyebrow: acf.post_proof_eyebrow || "Execution in Action",
    postProofTitle: acf.post_proof_title || "Defined Content Buckets & Post Performance",
    postProofSubtitle:
      acf.post_proof_subtitle ||
      "High-converting content pillars engineered to balance industry depth, personal storytelling, and viral reach.",
    postScreenshots: postScreenshots.length > 0 ? postScreenshots : undefined,
    resultsStats: resultsStats.length > 0 ? resultsStats : undefined,
    analyticsScreenshot: analyticsScreenshot || undefined,
    chartData: chartData.length > 1 ? chartData : undefined,
    chartTitle: acf.chart_title || "Performance Trajectory",
    testimonialQuote: acf.testimonial_quote || "",
    testimonialAuthor: acf.testimonial_author || "",
    seoTitle: acf.seo_title || undefined,
    seoDescription: acf.seo_description || undefined,
    seoImage: resolveImageUrl(acf.seo_image, mediaMap) || undefined,
    noindex: !!acf.seo_noindex,
    content: cleanCaseStudyContent(item.content?.rendered || ""),
    bgColor: acf.card_bg_color || "#0c287a",
    link: `/case-studies/${item.slug || item.id}`,
  };
}

/**
 * 3. Case Studies Fetcher
 */
export async function getCaseStudies(): Promise<CaseStudyItem[]> {
  if (!WP_BASE_URL) return [];

  try {
    const [res, mediaMap] = await Promise.all([
      fetch(`${WP_BASE_URL}/wp-json/wp/v2/case-studies?_embed&per_page=20`, {
        next: { revalidate: 60, tags: ["case-studies"] },
      }),
      getMediaMap(),
    ]);

    if (!res.ok) throw new Error(`WP case-studies returned status ${res.status}`);
    const items = await res.json();
    if (!Array.isArray(items) || items.length === 0) return [];

    return items.map((item) => mapWordPressCaseStudy(item, mediaMap));
  } catch (err) {
    console.warn("WordPress getCaseStudies fetch failed, using fallback:", err);
    return [];
  }
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudyItem | null> {
  const all = await getCaseStudies();
  const normalized = decodeURIComponent(slug).toLowerCase().trim();

  // Search by slug, id, clientName, or title
  const found = all.find((cs) => {
    if (cs.slug.toLowerCase() === normalized) return true;
    if (cs.id === normalized) return true;
    if (cs.clientName && cs.clientName.toLowerCase().trim() === normalized) return true;
    if (cs.clientName && cs.clientName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-") === normalized) return true;
    if (cs.title && cs.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-") === normalized) return true;
    return false;
  });
  if (found) return found;

  if (WP_BASE_URL) {
    try {
      const [res, mediaMap] = await Promise.all([
        fetch(`${WP_BASE_URL}/wp-json/wp/v2/case-studies?slug=${slug}&_embed`, {
          next: { revalidate: 60, tags: ["case-studies"] },
        }),
        getMediaMap(),
      ]);
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return mapWordPressCaseStudy(data[0], mediaMap);
      }
    } catch (e) {
      console.warn("Direct getCaseStudyBySlug query failed:", e);
    }
  }

  return null;
}

/**
 * 4. Testimonials Fetcher
 */
export async function getTestimonials(): Promise<TestimonialItem[]> {
  if (!WP_BASE_URL) return testimonialsData;

  try {
    const res = await fetch(`${WP_BASE_URL}/wp-json/wp/v2/testimonials?per_page=20`, {
      next: { revalidate: 60, tags: ["testimonials"] },
    });
    if (!res.ok) throw new Error(`WP testimonials returned status ${res.status}`);
    const items = await res.json();
    if (!Array.isArray(items) || items.length === 0) return testimonialsData;

    return items.map((item: any) => ({
      id: String(item.id),
      quote: item.acf?.quote || item.title?.rendered || "",
      author: item.acf?.author_name || "Client",
      role: item.acf?.author_role || "Executive",
      company: item.acf?.company || "",
    }));
  } catch (err) {
    console.warn("WordPress getTestimonials fetch failed, using fallback:", err);
    return testimonialsData;
  }
}

/**
 * 5. FAQs Fetcher
 */
export async function getFaqs(): Promise<FaqItem[]> {
  if (!WP_BASE_URL) return faqsData;

  try {
    const res = await fetch(`${WP_BASE_URL}/wp-json/wp/v2/faqs?per_page=30`, {
      next: { revalidate: 60, tags: ["faqs"] },
    });
    if (!res.ok) throw new Error(`WP faqs returned status ${res.status}`);
    const items = await res.json();
    if (!Array.isArray(items) || items.length === 0) return faqsData;

    return items.map((item: any) => ({
      question: item.title?.rendered || item.acf?.question || "Question",
      answer:
        item.content?.rendered?.replace(/<[^>]+>/g, "").trim() ||
        item.acf?.answer ||
        "",
    }));
  } catch (err) {
    console.warn("WordPress getFaqs fetch failed, using fallback:", err);
    return faqsData;
  }
}

/**
 * 6. Job Openings Fetcher (HireZoot / AWSM Job Openings)
 */
export async function getJobOpenings(): Promise<JobPosting[]> {
  if (!WP_BASE_URL) return mockJobPostings;

  try {
    const res = await fetch(`${WP_BASE_URL}/wp-json/wp/v2/awsm_job_openings?_embed&per_page=50`, {
      next: { revalidate: 60, tags: ["jobs"] },
    });
    if (!res.ok) throw new Error(`WP job openings returned status ${res.status}`);
    const items = await res.json();
    if (!Array.isArray(items) || items.length === 0) return mockJobPostings;

    return items.map((item: any) => {
      const rawTitle = item.title?.rendered || "Open Role";
      let category = "Marketing";
      const tLower = rawTitle.toLowerCase();
      if (tLower.includes("design") || tLower.includes("ui") || tLower.includes("ux")) category = "Designer";
      else if (tLower.includes("market") || tLower.includes("growth")) category = "Marketing";
      else if (tLower.includes("develop") || tLower.includes("engineer")) category = "Developer";
      else if (tLower.includes("hr") || tLower.includes("human resource")) category = "Human Resources";
      else if (tLower.includes("sale") || tLower.includes("business development")) category = "Sales";
      else if (tLower.includes("content") || tLower.includes("writer")) category = "Content";
      else if (tLower.includes("support")) category = "Customer Support";

      let experience = "1 - 3 Years";
      const expMatch = rawTitle.match(/\|\s*([^|]+)$/);
      if (expMatch) {
        experience = expMatch[1].trim();
      }

      const badges = ["Active Hiring", "Full Time"];
      if (tLower.includes("intern")) {
        badges[1] = "Internship";
      }

      return {
        id: item.slug || String(item.id),
        title: rawTitle,
        category,
        experience,
        badges,
        link: item.link || `/career#current-openings`,
        description: item.content?.rendered || item.excerpt?.rendered || "",
      };
    });
  } catch (err) {
    console.warn("WordPress getJobOpenings fetch failed, using fallback:", err);
    return mockJobPostings;
  }
}

export async function getJobBySlug(slug: string): Promise<JobPosting | null> {
  const jobs = await getJobOpenings();
  return jobs.find((j) => j.id === slug) || null;
}