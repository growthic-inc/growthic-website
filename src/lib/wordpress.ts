import {
  BlogPost,
  ServiceItem,
  ServiceLineRef,
  ServiceShowcaseItem,
  ServiceCaseStudyCard,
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
  caseStudiesData,
  testimonialsData,
  faqsData,
  mockJobPostings,
} from "./mockData";
import { realCaseStudiesData } from "./caseStudiesRealData";

function getRawWordPressUrl(): string {
  return (
    process.env.WORDPRESS_API_URL ||
    process.env.NEXT_PUBLIC_WORDPRESS_URL ||
    ""
  );
}

/**
 * Resolve normalized WP origin URL.
 * Guard: fails loudly in Vercel production builds if WORDPRESS_API_URL is missing
 * so a misconfigured production deployment never silently publishes mock data.
 */
function getWordPressBaseUrl(): string {
  const base = getRawWordPressUrl()
    .replace(/\/wp-json\/?$/, "")
    .replace(/\/$/, "");
  if (!base && process.env.VERCEL_ENV === "production") {
    throw new Error(
      "WORDPRESS_API_URL is required when VERCEL_ENV=production. Refusing to continue with mock content."
    );
  }
  return base;
}

function getPreviewSecret(): string {
  return process.env.WORDPRESS_PREVIEW_SECRET?.trim() || "";
}

const DEFAULT_WP_TIMEOUT_MS = 8000;
const RETRYABLE_STATUSES = new Set([429]);

function sanitizeUrlForLog(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    parsed.search = "";
    parsed.hash = "";
    return parsed.toString();
  } catch {
    return rawUrl.split("?")[0];
  }
}

function redactSecretText(text: string): string {
  if (!text) return "";
  let redacted = text.replace(/([?&]secret=)[^&\s"'`)]+/gi, "$1[REDACTED]");
  const secret = getPreviewSecret();
  if (secret) {
    redacted = redacted.split(secret).join("[REDACTED]");
    const encoded = encodeURIComponent(secret);
    if (encoded && encoded !== secret) {
      redacted = redacted.split(encoded).join("[REDACTED]");
    }
  }
  return redacted;
}

function wrapSanitizedError(err: unknown, rawUrl: string): Error {
  if (err instanceof WordPressHttpError) {
    return err;
  }
  const safeUrl = sanitizeUrlForLog(rawUrl);
  const rawName = err instanceof Error ? err.name : "Error";
  const rawMsg = err instanceof Error ? err.message : String(err);
  const safeMsg = redactSecretText(rawMsg);
  const wrapped = new Error(`WordPress request error (${safeUrl}): ${safeMsg}`);
  if (rawName === "TimeoutError" || rawName === "AbortError") {
    wrapped.name = rawName;
  }
  return wrapped;
}

class WordPressHttpError extends Error {
  status: number;
  url: string;
  bodySnippet: string;

  constructor(status: number, url: string, bodySnippet = "") {
    const safeUrl = sanitizeUrlForLog(url);
    const safeSnippet = redactSecretText(bodySnippet);
    super(`WordPress API returned HTTP ${status} for ${safeUrl}`);
    this.name = "WordPressHttpError";
    this.status = status;
    this.url = safeUrl;
    this.bodySnippet = safeSnippet;
  }
}

let activeWpRequests = 0;
const wpWaitQueue: Array<() => void> = [];

function getMaxWpConcurrency(): number {
  return process.env.NEXT_PHASE === "phase-production-build" ? 2 : 4;
}

async function withWpConcurrency<T>(fn: () => Promise<T>): Promise<T> {
  const limit = getMaxWpConcurrency();
  if (activeWpRequests >= limit) {
    await new Promise<void>((resolve) => wpWaitQueue.push(resolve));
  }
  activeWpRequests += 1;
  try {
    return await fn();
  } finally {
    activeWpRequests -= 1;
    const next = wpWaitQueue.shift();
    if (next) next();
  }
}

function isRetryableError(err: unknown): boolean {
  if (err instanceof WordPressHttpError) {
    return err.status >= 500 || RETRYABLE_STATUSES.has(err.status);
  }
  return true;
}

async function wpFetchResponse(
  url: string,
  init: RequestInit & { next?: { revalidate?: number; tags?: string[] } }
): Promise<Response> {
  const timeoutMs = Number(process.env.WP_FETCH_TIMEOUT_MS) || DEFAULT_WP_TIMEOUT_MS;
  const maxAttempts = 3;
  let lastError: unknown;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await withWpConcurrency(() =>
        fetch(url, {
          ...init,
          signal: AbortSignal.timeout(timeoutMs),
        })
      );
      if (!res.ok) {
        const snippet = await res
          .text()
          .then((t) => t.slice(0, 200))
          .catch(() => "");
        throw new WordPressHttpError(res.status, url, snippet);
      }
      return res;
    } catch (err) {
      const sanitizedErr = wrapSanitizedError(err, url);
      lastError = sanitizedErr;
      if (attempt < maxAttempts && isRetryableError(sanitizedErr)) {
        await new Promise((resolve) => setTimeout(resolve, 300 * attempt));
        continue;
      }
      throw sanitizedErr;
    }
  }

  throw lastError instanceof Error ? lastError : wrapSanitizedError(lastError, url);
}

async function wpFetchJson<T = any>(
  url: string,
  init: RequestInit & { next?: { revalidate?: number; tags?: string[] } }
): Promise<T> {
  const res = await wpFetchResponse(url, init);
  try {
    return (await res.json()) as T;
  } catch (err) {
    throw wrapSanitizedError(err, url);
  }
}

function decodeHtmlEntities(input: string): string {
  if (!input) return "";
  return input
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number(dec);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => {
      const code = parseInt(hex, 16);
      return Number.isFinite(code) ? String.fromCodePoint(code) : _;
    })
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#039;|&apos;/gi, "'")
    .replace(/&hellip;/gi, "...")
    .replace(/&ndash;/gi, "-")
    .replace(/&mdash;/gi, "-");
}

function normalizeWpDateIso(rawDate?: string): string | undefined {
  if (!rawDate || !rawDate.trim()) return undefined;
  const trimmed = rawDate.trim();
  const candidate =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}$/.test(trimmed)
      ? `${trimmed}Z`
      : trimmed;
  const ms = Date.parse(candidate);
  if (Number.isNaN(ms)) return undefined;
  return new Date(ms).toISOString();
}

function calculateReadTime(html: string): string {
  const text = html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const words = text ? text.split(" ").length : 0;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

function extractBlogCategories(post: any): string[] {
  const embeddedTerms = post?._embedded?.["wp:term"];
  if (!Array.isArray(embeddedTerms)) return [];

  const names: string[] = [];
  const seen = new Set<string>();
  for (const group of embeddedTerms) {
    if (!Array.isArray(group)) continue;
    for (const term of group) {
      if (term?.taxonomy !== "category") continue;
      const slug = String(term.slug || "").toLowerCase().trim();
      const name = decodeHtmlEntities(String(term.name || "").trim());
      if (!name || slug === "uncategorized" || name.toLowerCase() === "uncategorized") {
        continue;
      }
      const key = name.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        names.push(name);
      }
    }
  }
  return names;
}

function mapWordPressBlogPost(post: any): BlogPost {
  const contentHtml = post.content?.rendered || "";
  const categories = extractBlogCategories(post);
  const publishedAtIso = normalizeWpDateIso(post.date_gmt || post.date);
  const displayDate = publishedAtIso
    ? new Date(publishedAtIso).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "";

  return {
    id: String(post.id),
    title: decodeHtmlEntities(
      String(post.title?.rendered || "Untitled").replace(/<[^>]+>/g, "").trim()
    ),
    slug: post.slug || String(post.id),
    excerpt: decodeHtmlEntities(
      String(post.excerpt?.rendered || "").replace(/<[^>]+>/g, "").trim()
    ),
    content: contentHtml,
    coverImage:
      post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
      "/images/blogs/blog-cover-wp-fallback.png",
    author: decodeHtmlEntities(post._embedded?.author?.[0]?.name || "Growthic Team"),
    date: displayDate,
    publishedAtIso,
    readTime: calculateReadTime(contentHtml),
    category: categories[0] || "",
    categories,
    yoast: post.yoast_head_json || null,
  };
}

async function fetchWordPressDraftPreview(
  type: "post" | "case-studies",
  identifier: { slug?: string; id?: string }
): Promise<any | null> {
  const baseUrl = getWordPressBaseUrl();
  const previewSecret = getPreviewSecret();
  if (!baseUrl || !previewSecret) return null;

  try {
    const params = new URLSearchParams({
      secret: previewSecret,
      type,
    });
    if (identifier.id) params.set("id", identifier.id);
    if (identifier.slug) params.set("slug", identifier.slug);

    return await wpFetchJson(
      `${baseUrl}/wp-json/growthic/v1/preview?${params.toString()}`,
      { cache: "no-store" }
    );
  } catch (err) {
    const safeMsg = redactSecretText(
      err instanceof Error ? err.message : String(err)
    );
    console.warn(`WordPress draft preview fetch failed (${type}): ${safeMsg}`);
    return null;
  }
}

/**
 * 1. Blog Posts Fetcher (paginated across X-WP-TotalPages; empty stays empty when CMS is configured)
 */
export async function getBlogPosts(): Promise<BlogPost[]> {
  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) return blogPostsData;

  const perPage = 50;
  const fetchInit = { next: { revalidate: 60, tags: ["post"] } };
  const firstRes = await wpFetchResponse(
    `${baseUrl}/wp-json/wp/v2/posts?_embed&per_page=${perPage}&page=1`,
    fetchInit
  );
  const totalPagesHeader = Number(firstRes.headers.get("x-wp-totalpages") || "1");
  const totalPages = Math.min(Math.max(1, Number.isFinite(totalPagesHeader) ? totalPagesHeader : 1), 20);
  const firstPosts = await firstRes.json();
  if (!Array.isArray(firstPosts) || firstPosts.length === 0) {
    return [];
  }

  const allRaw: any[] = [...firstPosts];
  if (totalPages > 1) {
    const pageNumbers = Array.from({ length: totalPages - 1 }, (_, i) => i + 2);
    const remainingPages = await Promise.all(
      pageNumbers.map((page) =>
        wpFetchJson<any[]>(
          `${baseUrl}/wp-json/wp/v2/posts?_embed&per_page=${perPage}&page=${page}`,
          fetchInit
        )
      )
    );
    for (const pageItems of remainingPages) {
      if (Array.isArray(pageItems)) {
        allRaw.push(...pageItems);
      }
    }
  }

  return allRaw.map(mapWordPressBlogPost);
}

export async function getBlogPostBySlug(
  slug: string,
  options?: { draft?: boolean; draftId?: string }
): Promise<BlogPost | null> {
  if (options?.draft) {
    const draftItem = await fetchWordPressDraftPreview("post", {
      slug,
      id: options.draftId,
    });
    if (draftItem) {
      return mapWordPressBlogPost(draftItem);
    }
  }

  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) {
    return blogPostsData.find((p) => p.slug === slug) || null;
  }

  const items = await wpFetchJson<any[]>(
    `${baseUrl}/wp-json/wp/v2/posts?slug=${encodeURIComponent(slug)}&_embed`,
    { next: { revalidate: 60, tags: ["post"] } }
  );
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }
  return mapWordPressBlogPost(items[0]);
}

/**
 * 2. Services Fetcher
 */
export async function getServices(): Promise<ServiceItem[]> {
  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) return [];

  const items = await wpFetchJson<any[]>(
    `${baseUrl}/wp-json/wp/v2/services?_embed&per_page=20`,
    { next: { revalidate: 60, tags: ["services"] } }
  );
  if (!Array.isArray(items) || items.length === 0) return [];

  return items.map((item: any, idx: number) => ({
    id: String(item.id),
    number: item.acf?.service_number || String(idx + 1).padStart(2, "0"),
    title: decodeHtmlEntities(item.title?.rendered || "Service"),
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
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  const services = await getServices();
  return services.find((s) => s.slug === slug) || null;
}

let mediaCache: Map<number, string> = new Map();
let mediaCacheTime = 0;

async function getMediaMap(): Promise<Map<number, string>> {
  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) return mediaCache;
  const now = Date.now();
  // Cache for 30s in-memory
  if (mediaCache.size > 0 && now - mediaCacheTime < 30000) {
    return mediaCache;
  }

  const items = await wpFetchJson<any[]>(
    `${baseUrl}/wp-json/wp/v2/media?per_page=100&_fields=id,source_url`,
    { next: { revalidate: 60, tags: ["media"] } }
  );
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

function extractServiceLines(item: any): ServiceLineRef[] {
  if (Array.isArray(item?.service_lines)) {
    return item.service_lines
      .filter((t: any) => t && t.slug)
      .map((t: any) => ({
        id: Number(t.id) || 0,
        slug: String(t.slug),
        name: String(t.name || t.slug),
      }));
  }

  const embeddedTerms = item?._embedded?.["wp:term"];
  if (!Array.isArray(embeddedTerms)) return [];

  const matched: ServiceLineRef[] = [];
  for (const group of embeddedTerms) {
    if (!Array.isArray(group)) continue;
    for (const term of group) {
      if (term?.taxonomy === "service_line" && term?.slug) {
        matched.push({
          id: Number(term.id) || 0,
          slug: String(term.slug),
          name: String(term.name || term.slug),
        });
      }
    }
  }
  return matched;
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
        image: img || "/images/case-studies/post-proof-fallback.jpg",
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

  // 7. Chart / Analytics Image Screenshot & Placement Media Images
  const placement = item.placement || {};
  const analyticsScreenshot = resolveImageUrl(acf.analytics_screenshot, mediaMap);
  const clientAvatar = resolveImageUrl(acf.client_avatar, mediaMap);
  const heroImageAcf = resolveImageUrl(acf.hero_image, mediaMap);
  const ourWorkImage =
    resolveImageUrl(placement.our_work_image, mediaMap) ||
    resolveImageUrl(acf.our_work_image, mediaMap);
  const homepageImage =
    resolveImageUrl(placement.homepage_image, mediaMap) ||
    resolveImageUrl(acf.homepage_image, mediaMap);
  const featuredMediaUrl = item._embedded?.["wp:featuredmedia"]?.[0]?.source_url;

  const rawShowOnHomepage =
    placement.has_config !== undefined && placement.has_config
      ? placement.show_on_homepage
      : acf.show_on_homepage;
  const showOnHomepage =
    rawShowOnHomepage === undefined || rawShowOnHomepage === ""
      ? undefined
      : Boolean(
          rawShowOnHomepage === true ||
            rawShowOnHomepage === 1 ||
            rawShowOnHomepage === "1" ||
            rawShowOnHomepage === "true"
        );

  const rawHomepageOrder = placement.homepage_order ?? acf.homepage_order;
  const parsedHomepageOrder = Number(rawHomepageOrder);
  const homepageOrder =
    Number.isFinite(parsedHomepageOrder) && parsedHomepageOrder > 0
      ? parsedHomepageOrder
      : undefined;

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
  // 3. Placement images (ourWorkImage / homepageImage) if only those were uploaded
  // 4. Client Avatar / Uploaded brand graphic
  // 5. Analytics screenshot
  // 6. Default Framer high-res image
  const showcaseImage =
    heroImageAcf ||
    featuredMediaUrl ||
    ourWorkImage ||
    homepageImage ||
    clientAvatar ||
    analyticsScreenshot ||
    "/images/brand/og-default.jpg";

  return {
    id: String(item.id),
    slug: item.slug || String(item.id),
    title: displayTitle,
    headline,
    subtitle: acf.subtitle || acf.category || acf.client_name || "Growth Story",
    category: acf.category || "Client Success",
    serviceLines: extractServiceLines(item),
    year: acf.year || "2026",
    image: showcaseImage,
    ourWorkImage: ourWorkImage || undefined,
    homepageImage: homepageImage || undefined,
    showOnHomepage,
    homepageOrder,
    isWordPressSource: true,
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
    link: `/our-work/${item.slug || item.id}`,
  };
}

/**
 * 3. Case Studies Fetcher
 * Returns the 7 verified Growthic case studies with real assets, merging any new
 * published WordPress case studies beyond legacy placeholder test IDs (51, 61, 65).
 */
export async function getCaseStudies(): Promise<CaseStudyItem[]> {
  const curated = [...realCaseStudiesData];
  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) return curated;

  const isDev = process.env.NODE_ENV === "development";
  const fetchInit: RequestInit & { next?: { revalidate?: number; tags?: string[] } } = isDev
    ? { cache: "no-store", headers: { "Cache-Control": "no-cache" } }
    : { next: { revalidate: 60, tags: ["case-studies"] } };

  const [items, mediaMap] = await Promise.all([
    wpFetchJson<any[]>(
      `${baseUrl}/wp-json/wp/v2/case-studies?_embed&per_page=100`,
      fetchInit
    ),
    getMediaMap(),
  ]);

  if (!Array.isArray(items) || items.length === 0) return curated;

  const legacyTestIds = new Set(["51", "61", "65"]);
  const curatedIndexByToken = new Map<string, number>();
  curated.forEach((cs, idx) => {
    curatedIndexByToken.set(cs.slug.toLowerCase(), idx);
    curatedIndexByToken.set(cs.id.toLowerCase(), idx);
    cs.aliases?.forEach((a) => curatedIndexByToken.set(a.toLowerCase(), idx));
  });

  const extraWp: CaseStudyItem[] = [];
  for (const rawItem of items) {
    const wpCs = mapWordPressCaseStudy(rawItem, mediaMap);
    if (legacyTestIds.has(wpCs.id)) continue;

    const slugKey = wpCs.slug.toLowerCase();
    const clientKey = wpCs.clientName
      ? wpCs.clientName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-")
      : "";
    const matchedIdx =
      curatedIndexByToken.get(slugKey) ??
      (clientKey ? curatedIndexByToken.get(clientKey) : undefined);

    if (matchedIdx !== undefined) {
      // Merge WordPress placement & artwork controls cleanly onto the curated record
      const base = curated[matchedIdx];
      const hasWpHeroImage =
        Boolean(rawItem?.acf?.hero_image) ||
        Boolean(rawItem?._embedded?.["wp:featuredmedia"]?.[0]?.source_url);
      curated[matchedIdx] = {
        ...base,
        image: hasWpHeroImage ? wpCs.image : base.image,
        ourWorkImage: wpCs.ourWorkImage || base.ourWorkImage,
        homepageImage: wpCs.homepageImage || base.homepageImage,
        showOnHomepage:
          wpCs.showOnHomepage !== undefined ? wpCs.showOnHomepage : base.showOnHomepage,
        homepageOrder: wpCs.homepageOrder ?? base.homepageOrder,
        serviceLines:
          wpCs.serviceLines && wpCs.serviceLines.length > 0
            ? wpCs.serviceLines
            : base.serviceLines,
        seoTitle: wpCs.seoTitle || base.seoTitle,
        seoDescription: wpCs.seoDescription || base.seoDescription,
        seoImage: wpCs.seoImage || base.seoImage,
        noindex: rawItem?.acf?.seo_noindex !== undefined ? wpCs.noindex : base.noindex,
        isWordPressSource: true,
      };
    } else {
      extraWp.push(wpCs);
    }
  }

  return [...curated, ...extraWp];
}

/**
 * 3a. Homepage Featured Case Studies Selector
 * Honors WordPress `show_on_homepage` toggles and ascending `homepage_order`.
 * WordPress-configured items take precedence on tied order numbers, capped at 3 stacked cards.
 */
export async function getHomepageCaseStudies(limit = 3): Promise<CaseStudyItem[]> {
  const all = await getCaseStudies();
  const publicStudies = all.filter((cs) => !cs.noindex);

  const selected = publicStudies
    .filter((cs) => cs.showOnHomepage === true)
    .sort((a, b) => {
      const orderDiff = (a.homepageOrder ?? 999) - (b.homepageOrder ?? 999);
      if (orderDiff !== 0) return orderDiff;
      return Number(Boolean(b.isWordPressSource)) - Number(Boolean(a.isWordPressSource));
    });

  if (selected.length > 0) {
    return selected.slice(0, limit);
  }

  // Only if WordPress explicitly unchecked all defaults and added zero replacements
  const hasExplicitWpHomepageConfig = publicStudies.some(
    (cs) => cs.isWordPressSource && cs.showOnHomepage !== undefined
  );
  return hasExplicitWpHomepageConfig ? [] : publicStudies.slice(0, limit);
}

/**
 * 3b. Service Line Showcase Config & Case Study Resolver (Curated Pins -> Service Line Taxonomy -> Legacy Category Bridge -> Fallback)
 */
export async function getServiceShowcaseConfig(): Promise<ServiceShowcaseItem[]> {
  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) return [];

  const isDev = process.env.NODE_ENV === "development";
  const fetchInit: RequestInit & { next?: { revalidate?: number; tags?: string[] } } = isDev
    ? { cache: "no-store", headers: { "Cache-Control": "no-cache" } }
    : { next: { revalidate: 60, tags: ["services", "case-studies"] } };

  const data = await wpFetchJson<any>(
    `${baseUrl}/wp-json/growthic/v1/service-case-studies`,
    fetchInit
  );
  if (!Array.isArray(data?.services)) return [];

  return data.services.map((s: any) => ({
    id: Number(s.id) || 0,
    slug: String(s.slug || ""),
    name: String(s.name || ""),
    description: s.description ? String(s.description) : undefined,
    pinnedIds: Array.isArray(s.pinnedIds)
      ? s.pinnedIds.map((id: any) => Number(id)).filter((id: number) => id > 0)
      : [],
    seoTitle: s.seoTitle ? String(s.seoTitle) : undefined,
    seoDescription: s.seoDescription ? String(s.seoDescription) : undefined,
    seoImage: s.seoImage ? String(s.seoImage) : undefined,
    aeoSummary: s.aeoSummary ? String(s.aeoSummary) : undefined,
    faqs: Array.isArray(s.faqs)
      ? s.faqs
          .filter((f: any) => f && f.question && f.answer)
          .map((f: any) => ({
            question: String(f.question),
            answer: String(f.answer),
          }))
      : [],
  }));
}

export async function getServiceSeoConfig(
  serviceSlug: string
): Promise<ServiceShowcaseItem | null> {
  const normalizedSlug = serviceSlug.replace(/-2$/, "").toLowerCase();
  const config = await getServiceShowcaseConfig();
  return (
    config.find((item) => item.slug.toLowerCase() === normalizedSlug) || null
  );
}

function toServiceCaseStudyCard(cs: CaseStudyItem): ServiceCaseStudyCard {
  const title = cs.clientCompany || cs.clientName || cs.title || "Case Study";
  const description =
    cs.subtitle && cs.subtitle !== cs.category
      ? cs.subtitle
      : cs.headline || cs.subtitle || "Measured client growth outcome.";

  return {
    title,
    description,
    metric: cs.metrics || "+150%",
    metricLabel: cs.heroMetricLabel || "Primary Business Impact",
    image: cs.ourWorkImage || cs.image,
    href: `/our-work/${cs.slug || cs.id}`,
  };
}

function matchesLegacyCategory(cs: CaseStudyItem, normalizedSlug: string): boolean {
  const haystack = `${cs.category || ""}`.toLowerCase();
  if (!haystack) return false;
  const words = normalizedSlug.split("-").filter((w) => w.length > 2);
  return words.length > 0 && words.every((w) => haystack.includes(w));
}

export async function getCaseStudiesForService(
  serviceSlug: string,
  options?: {
    limit?: number;
    fallbackItems?: ServiceCaseStudyCard[];
  }
): Promise<ServiceCaseStudyCard[]> {
  const limit = options?.limit ?? 2;
  const fallbackItems = options?.fallbackItems ?? [];
  const normalizedSlug = serviceSlug.replace(/-2$/, "").toLowerCase();

  const [allStudies, showcaseConfig] = await Promise.all([
    getCaseStudies(),
    getServiceShowcaseConfig(),
  ]);

  // Safeguard: never expose unlisted (seo_noindex) studies on public service pages
  const publicStudies = allStudies.filter((cs) => !cs.noindex);
  if (publicStudies.length === 0) {
    return fallbackItems.slice(0, limit);
  }

  const byId = new Map<string, CaseStudyItem>(
    publicStudies.map((cs) => [String(cs.id), cs])
  );
  const selected: CaseStudyItem[] = [];
  const seenIds = new Set<string>();

  const pushUnique = (cs?: CaseStudyItem) => {
    if (!cs || seenIds.has(String(cs.id)) || selected.length >= limit) return;
    seenIds.add(String(cs.id));
    selected.push(cs);
  };

  // 1. Curated Pinned Case Studies for this Service Line (in exact WP drag-drop order)
  const serviceConfig = showcaseConfig.find(
    (s) => s.slug.toLowerCase() === normalizedSlug
  );
  if (serviceConfig?.pinnedIds?.length) {
    for (const pinnedId of serviceConfig.pinnedIds) {
      pushUnique(byId.get(String(pinnedId)));
    }
  }

  // 2. Auto-fill from Case Studies tagged with this Service Line taxonomy
  for (const cs of publicStudies) {
    if (selected.length >= limit) break;
    const hasServiceLine = cs.serviceLines?.some(
      (line) => line.slug.toLowerCase() === normalizedSlug
    );
    if (hasServiceLine) {
      pushUnique(cs);
    }
  }

  // 3. Transition compatibility bridge: match legacy free-text category if nothing pinned/tagged yet
  if (selected.length === 0) {
    for (const cs of publicStudies) {
      if (selected.length >= limit) break;
      if (matchesLegacyCategory(cs, normalizedSlug)) {
        pushUnique(cs);
      }
    }
  }

  // 4. Fallback only when WordPress has no matching studies for this service yet
  if (selected.length === 0) {
    return fallbackItems.slice(0, limit);
  }

  return selected.map(toServiceCaseStudyCard);
}

export async function getCaseStudyBySlug(
  slug: string,
  options?: { draft?: boolean; draftId?: string }
): Promise<CaseStudyItem | null> {
  if (options?.draft) {
    const [draftItem, mediaMap] = await Promise.all([
      fetchWordPressDraftPreview("case-studies", {
        slug,
        id: options.draftId,
      }),
      getMediaMap(),
    ]);
    if (draftItem) {
      return mapWordPressCaseStudy(draftItem, mediaMap);
    }
  }

  const all = await getCaseStudies();
  const normalized = decodeURIComponent(slug).toLowerCase().trim();

  // Search by slug, id, alias, clientName, or title
  const found = all.find((cs) => {
    if (cs.slug.toLowerCase() === normalized) return true;
    if (cs.id.toLowerCase() === normalized) return true;
    if (cs.aliases?.some((a) => a.toLowerCase() === normalized)) return true;
    if (cs.clientName && cs.clientName.toLowerCase().trim() === normalized) return true;
    if (cs.clientName && cs.clientName.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-") === normalized) return true;
    if (cs.title && cs.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-") === normalized) return true;
    return false;
  });
  if (found) return found;

  const baseUrl = getWordPressBaseUrl();
  if (baseUrl) {
    const [data, mediaMap] = await Promise.all([
      wpFetchJson<any[]>(
        `${baseUrl}/wp-json/wp/v2/case-studies?slug=${encodeURIComponent(slug)}&_embed`,
        { next: { revalidate: 60, tags: ["case-studies"] } }
      ),
      getMediaMap(),
    ]);
    if (Array.isArray(data) && data.length > 0) {
      return mapWordPressCaseStudy(data[0], mediaMap);
    }
  }

  return null;
}

/**
 * 4. Testimonials Fetcher
 * Keeps the 7 curated testimonials combined with CMS testimonials (deduplicated) until all are migrated to WP.
 */
export async function getTestimonials(): Promise<TestimonialItem[]> {
  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) return testimonialsData;

  const items = await wpFetchJson<any[]>(
    `${baseUrl}/wp-json/wp/v2/testimonials?_embed&per_page=50`,
    { next: { revalidate: 60, tags: ["testimonials"] } }
  );

  const wpMapped: TestimonialItem[] = Array.isArray(items)
    ? items
        .map((item: any): TestimonialItem | null => {
          const quote = decodeHtmlEntities(
            String(item.acf?.quote || item.title?.rendered || "").trim()
          );
          const author = decodeHtmlEntities(String(item.acf?.author_name || "").trim());
          if (!quote || !author) return null;
          return {
            id: String(item.id),
            quote,
            author,
            role: decodeHtmlEntities(String(item.acf?.author_role || "").trim()),
            company: decodeHtmlEntities(String(item.acf?.company || "").trim()),
            avatar:
              item.acf?.avatar?.url ||
              item._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
              undefined,
          };
        })
        .filter((x: TestimonialItem | null): x is TestimonialItem => x !== null)
    : [];

  const seenAuthors = new Set(wpMapped.map((item) => item.author.toLowerCase().trim()));
  const merged = [
    ...wpMapped,
    ...testimonialsData.filter(
      (curated) => !seenAuthors.has(curated.author.toLowerCase().trim())
    ),
  ];
  return merged;
}

/**
 * 5. FAQs Fetcher
 */
export async function getFaqs(): Promise<FaqItem[]> {
  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) return faqsData;

  const items = await wpFetchJson<any[]>(
    `${baseUrl}/wp-json/wp/v2/faqs?per_page=30`,
    { next: { revalidate: 60, tags: ["faqs"] } }
  );
  if (!Array.isArray(items) || items.length === 0) return [];

  return items.map((item: any) => ({
    question: decodeHtmlEntities(
      item.title?.rendered || item.acf?.question || "Question"
    ),
    answer: decodeHtmlEntities(
      item.content?.rendered?.replace(/<[^>]+>/g, "").trim() ||
        item.acf?.answer ||
        ""
    ),
  }));
}

function formatTaxonomySlugLabel(rawSlug: string): string {
  return decodeHtmlEntities(rawSlug)
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b[a-z]/g, (ch) => ch.toUpperCase());
}

function normalizeJobEmploymentType(rawType?: string): {
  label?: string;
  schemaType?: string;
} {
  if (!rawType) return {};
  const cleaned = rawType.trim().toLowerCase().replace(/[_-]+/g, " ");
  if (cleaned.includes("full time") || cleaned === "fulltime") {
    return { label: "Full Time", schemaType: "FULL_TIME" };
  }
  if (cleaned.includes("part time") || cleaned === "parttime") {
    return { label: "Part Time", schemaType: "PART_TIME" };
  }
  if (cleaned.includes("intern")) {
    return { label: "Internship", schemaType: "INTERN" };
  }
  if (cleaned.includes("contract") || cleaned.includes("freelance")) {
    return { label: "Contract", schemaType: "CONTRACTOR" };
  }
  if (cleaned.includes("temp")) {
    return { label: "Temporary", schemaType: "TEMPORARY" };
  }
  const formatted = formatTaxonomySlugLabel(rawType);
  return formatted ? { label: formatted } : {};
}

function parseAwsmValidThrough(rawExpiry?: string): {
  validThrough?: string;
  isExpired: boolean;
} {
  if (!rawExpiry || !rawExpiry.trim()) {
    return { validThrough: undefined, isExpired: false };
  }
  const trimmed = rawExpiry.trim();
  const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(trimmed);
  const candidate = isDateOnly ? `${trimmed}T23:59:59Z` : trimmed;
  const ms = Date.parse(candidate);
  if (Number.isNaN(ms)) {
    return { validThrough: undefined, isExpired: false };
  }
  const validThrough = isDateOnly ? trimmed : new Date(ms).toISOString();
  return {
    validThrough,
    isExpired: ms < Date.now(),
  };
}

function extractAwsmTaxonomyValues(item: any, prefix: string, taxonomy: string): string[] {
  const results: string[] = [];
  const seen = new Set<string>();
  const add = (val?: string) => {
    if (!val) return;
    const formatted = formatTaxonomySlugLabel(val);
    if (!formatted) return;
    const key = formatted.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      results.push(formatted);
    }
  };

  const embeddedTerms = item?._embedded?.["wp:term"];
  if (Array.isArray(embeddedTerms)) {
    for (const group of embeddedTerms) {
      if (!Array.isArray(group)) continue;
      for (const term of group) {
        if (term?.taxonomy === taxonomy && term?.name) {
          add(String(term.name));
        }
      }
    }
  }

  if (Array.isArray(item?.class_list)) {
    for (const cls of item.class_list) {
      if (typeof cls === "string" && cls.startsWith(prefix)) {
        add(cls.slice(prefix.length));
      }
    }
  }

  return results;
}

function mapWordPressJobOpening(item: any): JobPosting {
  const rawTitle = decodeHtmlEntities(
    String(item.title?.rendered || "Open Role").replace(/<[^>]+>/g, "").trim()
  );
  const jobMeta = item?.job_meta || {};

  const categories: string[] = Array.isArray(jobMeta.categories) && jobMeta.categories.length > 0
    ? jobMeta.categories.map((c: any) => decodeHtmlEntities(String(c)))
    : extractAwsmTaxonomyValues(item, "job-category-", "job-category");

  let category = categories[0] || "";
  if (!category) {
    const tLower = rawTitle.toLowerCase();
    if (tLower.includes("design") || tLower.includes("ui") || tLower.includes("ux")) {
      category = "Designer";
    } else if (tLower.includes("market") || tLower.includes("growth")) {
      category = "Marketing";
    } else if (tLower.includes("develop") || tLower.includes("engineer")) {
      category = "Developer";
    } else if (tLower.includes("hr") || tLower.includes("human resource")) {
      category = "Human Resources";
    } else if (tLower.includes("sale") || tLower.includes("business development")) {
      category = "Sales";
    } else if (tLower.includes("content") || tLower.includes("writer")) {
      category = "Content";
    } else if (tLower.includes("support")) {
      category = "Customer Support";
    } else {
      category = "Open Roles";
    }
  }

  const expFromMeta =
    typeof jobMeta.experience === "string" ? jobMeta.experience.trim() : "";
  const expMatch = rawTitle.match(/\|\s*([^|]+)$/);
  const experience = expFromMeta || (expMatch ? expMatch[1].trim() : "");

  const types: string[] = Array.isArray(jobMeta.types) && jobMeta.types.length > 0
    ? jobMeta.types.map((t: any) => decodeHtmlEntities(String(t)))
    : extractAwsmTaxonomyValues(item, "job-type-", "job-type");
  const { label: jobTypeLabel, schemaType: employmentType } = normalizeJobEmploymentType(
    types[0]
  );

  const locations: string[] = Array.isArray(jobMeta.locations) && jobMeta.locations.length > 0
    ? jobMeta.locations.map((l: any) => decodeHtmlEntities(String(l)))
    : extractAwsmTaxonomyValues(item, "job-location-", "job-location");

  const hasRemoteSignal =
    Boolean(jobMeta.is_remote) ||
    locations.some((loc) =>
      /\b(remote|anywhere|telecommute|work from home)\b/i.test(loc)
    ) ||
    types.some((t) => /\b(remote|telecommute)\b/i.test(t));

  const nonRemoteLocation = locations.find(
    (loc) => !/\b(remote|anywhere|telecommute|work from home)\b/i.test(loc)
  );
  const location = nonRemoteLocation || (hasRemoteSignal ? "Remote" : undefined);

  const rawExpiry =
    (typeof jobMeta.expiry === "string" ? jobMeta.expiry : "") ||
    (typeof item?.meta?.awsm_job_expiry === "string" ? item.meta.awsm_job_expiry : "");
  const { validThrough, isExpired } = parseAwsmValidThrough(rawExpiry);

  const badges = [jobTypeLabel, location].filter((b): b is string => Boolean(b));
  const slug = item.slug || String(item.id);

  return {
    id: slug,
    title: rawTitle,
    category,
    experience,
    badges,
    link: `/career/${slug}`,
    description: item.content?.rendered || item.excerpt?.rendered || "",
    datePosted: normalizeWpDateIso(item.date_gmt || item.date),
    validThrough,
    employmentType,
    jobTypeLabel,
    location,
    isRemote: hasRemoteSignal,
    isExpired,
  };
}

/**
 * 6. Job Openings Fetcher (AWSM Job Openings)
 * Works seamlessly with both current live WP class_list/meta and updated plugin job_meta.
 */
export async function getJobOpenings(options?: {
  includeExpired?: boolean;
}): Promise<JobPosting[]> {
  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) {
    return options?.includeExpired
      ? mockJobPostings
      : mockJobPostings.filter((j) => !j.isExpired);
  }

  const items = await wpFetchJson<any[]>(
    `${baseUrl}/wp-json/wp/v2/awsm_job_openings?_embed&per_page=50`,
    { next: { revalidate: 60, tags: ["jobs"] } }
  );
  if (!Array.isArray(items) || items.length === 0) return [];

  const mapped = items.map(mapWordPressJobOpening);
  return options?.includeExpired ? mapped : mapped.filter((j) => !j.isExpired);
}

export async function getJobBySlug(slug: string): Promise<JobPosting | null> {
  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) {
    return mockJobPostings.find((j) => j.id === slug) || null;
  }

  const items = await wpFetchJson<any[]>(
    `${baseUrl}/wp-json/wp/v2/awsm_job_openings?slug=${encodeURIComponent(slug)}&_embed`,
    { next: { revalidate: 60, tags: ["jobs"] } }
  );
  if (!Array.isArray(items) || items.length === 0) return null;
  return mapWordPressJobOpening(items[0]);
}

export interface GalleryImageItem {
  id: string;
  url: string;
  alt: string;
}

async function fetchWordPressGallery(
  endpointPath: string,
  revalidateTagName: string
): Promise<GalleryImageItem[]> {
  const baseUrl = getWordPressBaseUrl();
  if (!baseUrl) return [];

  const isDev = process.env.NODE_ENV === "development";
  const endpoint = `${baseUrl}/wp-json/growthic/v1/${endpointPath}`;
  const fetchInit: RequestInit & { next?: { revalidate?: number; tags?: string[] } } = isDev
    ? { cache: "no-store", headers: { "Cache-Control": "no-cache" } }
    : { next: { revalidate: 60, tags: [revalidateTagName] } };

  try {
    const data = await wpFetchJson<any>(endpoint, fetchInit);
    if (!Array.isArray(data?.images)) return [];

    return data.images
      .map((img: any, idx: number): GalleryImageItem | null => {
        const url = typeof img === "string" ? img.trim() : String(img?.url || "").trim();
        if (!url) return null;
        const alt =
          typeof img === "object" && img?.alt
            ? String(img.alt).trim()
            : `Growthic culture photo ${idx + 1}`;
        const id =
          typeof img === "object" && img?.id
            ? String(img.id)
            : `${revalidateTagName}-${idx + 1}`;
        return { id, url, alt };
      })
      .filter((item: GalleryImageItem | null): item is GalleryImageItem => item !== null);
  } catch (err) {
    if (err instanceof WordPressHttpError && err.status === 404) {
      console.warn(
        `WordPress optional gallery endpoint ${endpointPath} returned 404; using built-in photos.`
      );
      return [];
    }
    throw err;
  }
}

/**
 * 7. Career Clothesline Gallery Fetcher (/wp-json/growthic/v1/career-gallery)
 */
export async function getCareerGalleryImages(): Promise<GalleryImageItem[]> {
  return fetchWordPressGallery("career-gallery", "career-gallery");
}

export async function getCareerHeroImages(): Promise<string[]> {
  const items = await getCareerGalleryImages();
  return items.map((item) => item.url);
}

/**
 * 8. Team & Culture Hero Collage Gallery Fetcher (/wp-json/growthic/v1/team-culture-gallery)
 */
export async function getTeamCultureGalleryImages(): Promise<GalleryImageItem[]> {
  return fetchWordPressGallery("team-culture-gallery", "team-culture-gallery");
}