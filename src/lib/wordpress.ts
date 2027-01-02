import {
  BlogPost,
  ServiceItem,
  ServiceLineRef,
  ServiceShowcaseItem,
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

export async function fetchWordPressDraftPreview(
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

function decodeStr(val: unknown): string {
  if (val === null || val === undefined) return "";
  return decodeHtmlEntities(String(val).trim());
}

function decodeOpt(val: unknown): string | undefined {
  const s = decodeStr(val);
  return s.length > 0 ? s : undefined;
}

function parseStringList(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.map((item) => decodeStr(item)).filter(Boolean);
  }
  if (typeof val === "string") {
    return val
      .split(/[\n,]+/)
      .map((item) => decodeStr(item))
      .filter(Boolean);
  }
  return [];
}

function parseChartData(raw: any, numberedSource?: Record<string, any>): ChartDataPoint[] {
  const points: ChartDataPoint[] = [];

  if (Array.isArray(raw)) {
    for (const row of raw) {
      if (!row || typeof row !== "object") continue;
      const month = decodeStr(row.month);
      const num = typeof row.value === "number" ? row.value : parseFloat(String(row.value || "").replace(/,/g, ""));
      if (month && Number.isFinite(num)) {
        const label = decodeOpt(row.label);
        points.push(label ? { month, value: num, label } : { month, value: num });
      }
    }
    if (points.length > 0) return points;
  }

  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parseChartData(parsed);
      } catch {}
    }
    for (const line of trimmed.split("\n")) {
      const match = line.match(/^([^:,]+)[:,\t]+([0-9.,]+)(?:\s*\(([^)]+)\))?/);
      if (match) {
        const month = decodeStr(match[1]);
        const value = parseFloat(match[2].replace(/,/g, ""));
        const label = decodeOpt(match[3]);
        if (month && Number.isFinite(value)) {
          points.push(label ? { month, value, label } : { month, value });
        }
      }
    }
    if (points.length > 0) return points;
  }

  if (numberedSource && typeof numberedSource === "object") {
    for (let i = 1; i <= 12; i++) {
      const month = decodeStr(numberedSource[`chart_point_${i}_month`]);
      const rawVal = numberedSource[`chart_point_${i}_value`];
      const num = typeof rawVal === "number" ? rawVal : parseFloat(String(rawVal || "").replace(/,/g, ""));
      if (month && Number.isFinite(num)) {
        const label = decodeOpt(numberedSource[`chart_point_${i}_label`]);
        points.push(label ? { month, value: num, label } : { month, value: num });
      }
    }
  }

  return points;
}

function cleanCaseStudyContent(rawHtml: string): string {
  if (!rawHtml) return "";
  let cleaned = rawHtml.replace(/<h[1-6][^>]*class="[^"]*wp-block-post-title[^"]*"[^>]*>.*?<\/h[1-6]>/gi, "");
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
        name: decodeStr(t.name || t.slug),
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
          name: decodeStr(term.name || term.slug),
        });
      }
    }
  }
  return matched;
}

function mapWordPressCaseStudy(item: any, mediaMap?: Map<number, string>): CaseStudyItem {
  const customData =
    item.case_study_data && typeof item.case_study_data === "object"
      ? item.case_study_data
      : {};
  const rawAcf = item.acf && typeof item.acf === "object" ? item.acf : {};

  // Single source of truth: once native _growthic_cs_data exists (has_native_data === true),
  // native fields (including blank strings, empty arrays, false, and cleared images) win over ACF.
  // Fall back to ACF only for legacy entries without native data.
  let acf: Record<string, any>;
  if (item.has_native_data === true) {
    acf = { ...customData };
  } else if (item.has_native_data === false) {
    acf = { ...customData };
    for (const [k, v] of Object.entries(rawAcf)) {
      if (v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0)) {
        acf[k] = v;
      }
    }
  } else {
    acf = { ...customData };
    for (const [k, v] of Object.entries(rawAcf)) {
      if (
        !(k in customData) &&
        v !== undefined &&
        v !== null &&
        v !== "" &&
        !(Array.isArray(v) && v.length === 0)
      ) {
        acf[k] = v;
      }
    }
  }

  // 1. Legacy Stats (up to 3)
  const legacyStats: StatItem[] = [];
  for (let i = 1; i <= 3; i++) {
    const val = decodeStr(acf[`legacy_stat_${i}_val`]);
    const lbl = decodeStr(acf[`legacy_stat_${i}_lbl`]);
    if (val && lbl) legacyStats.push({ value: val, label: lbl });
  }

  // 2. Challenge Baseline Stats (up to 3)
  const challengeStats: StatItem[] = [];
  for (let i = 1; i <= 3; i++) {
    const val = decodeStr(acf[`challenge_stat_${i}_val`]);
    const lbl = decodeStr(acf[`challenge_stat_${i}_lbl`]);
    if (val && lbl) challengeStats.push({ value: val, label: lbl });
  }

  // 3. Objective Bullets (array or numbered)
  const objectiveBullets: string[] = Array.isArray(acf.objective_bullets)
    ? parseStringList(acf.objective_bullets)
    : [];
  if (objectiveBullets.length === 0) {
    for (let i = 1; i <= 6; i++) {
      const b = decodeStr(acf[`objective_bullet_${i}`]);
      if (b) objectiveBullets.push(b);
    }
  }

  // 4. Strategic Pillars (array or numbered 1..6)
  const approachPillars: ApproachPillar[] = [];
  if (Array.isArray(acf.approach_pillars)) {
    for (let i = 0; i < acf.approach_pillars.length; i++) {
      const row = acf.approach_pillars[i];
      if (!row || typeof row !== "object") continue;
      const title = decodeStr(row.title);
      if (!title) continue;
      const points = parseStringList(row.points);
      approachPillars.push({
        number: decodeStr(row.number) || String(i + 1).padStart(2, "0"),
        title,
        description: decodeStr(row.description),
        ...(points.length > 0 ? { points } : {}),
      });
    }
  } else {
    for (let i = 1; i <= 6; i++) {
      const title = decodeStr(acf[`pillar_${i}_title`]);
      const desc = decodeStr(acf[`pillar_${i}_desc`]);
      if (title) {
        approachPillars.push({
          number: String(i).padStart(2, "0"),
          title,
          description: desc,
        });
      }
    }
  }

  // 5. Post Proof Screenshots (array or numbered 1..6)
  const postScreenshots: PostScreenshotItem[] = [];
  if (Array.isArray(acf.post_screenshots)) {
    for (const row of acf.post_screenshots) {
      if (!row || typeof row !== "object") continue;
      const img = resolveImageUrl(row.image, mediaMap);
      const title = decodeStr(row.title);
      const bucket = decodeOpt(row.bucket);
      if (!img && !title && !bucket) continue;
      const fitVal = decodeStr(row.fit);
      postScreenshots.push({
        title: title || bucket || "",
        bucket,
        image: img,
        metric: decodeOpt(row.metric),
        impressions: decodeOpt(row.impressions),
        comments: decodeOpt(row.comments),
        reposts: decodeOpt(row.reposts),
        fit: fitVal === "cover" || fitVal === "contain" ? fitVal : undefined,
      });
    }
  } else {
    for (let i = 1; i <= 6; i++) {
      const img = resolveImageUrl(acf[`post_${i}_image`], mediaMap);
      const title = decodeStr(acf[`post_${i}_title`]);
      const bucket = decodeOpt(acf[`post_${i}_bucket`]);
      if (img || title || bucket) {
        const fitVal = decodeStr(acf[`post_${i}_fit`]);
        postScreenshots.push({
          title: title || bucket || "",
          bucket,
          image: img,
          metric: decodeOpt(acf[`post_${i}_metric`]),
          impressions: decodeOpt(acf[`post_${i}_impressions`]),
          comments: decodeOpt(acf[`post_${i}_comments`]),
          reposts: decodeOpt(acf[`post_${i}_reposts`]),
          fit: fitVal === "cover" || fitVal === "contain" ? fitVal : undefined,
        });
      }
    }
  }

  // 6. Results Bento KPI Stats (array or numbered 1..6)
  const resultsStats: StatItem[] = [];
  if (Array.isArray(acf.results_stats)) {
    for (const row of acf.results_stats) {
      if (!row || typeof row !== "object") continue;
      const val = decodeStr(row.value);
      const lbl = decodeStr(row.label);
      if (val && lbl) {
        const sub = decodeOpt(row.subtext);
        resultsStats.push(sub ? { value: val, label: lbl, subtext: sub } : { value: val, label: lbl });
      }
    }
  } else {
    for (let i = 1; i <= 6; i++) {
      const val = decodeStr(acf[`result_stat_${i}_val`]);
      const lbl = decodeStr(acf[`result_stat_${i}_lbl`]);
      const sub = decodeOpt(acf[`result_stat_${i}_sub`]);
      if (val && lbl) {
        resultsStats.push(sub ? { value: val, label: lbl, subtext: sub } : { value: val, label: lbl });
      }
    }
  }

  // 7. Before vs After rows, Transformation Steps, Speaking Photos, Podcasts & Social Comments
  const beforeAfter: CaseStudyItem["beforeAfter"] = [];
  if (Array.isArray(acf.before_after)) {
    for (const row of acf.before_after) {
      if (!row || typeof row !== "object") continue;
      const metric = decodeStr(row.metric);
      const before = decodeStr(row.before);
      const after = decodeStr(row.after);
      if (metric || before || after) {
        beforeAfter.push({ metric, before, after });
      }
    }
  } else {
    for (let i = 1; i <= 10; i++) {
      const metric = decodeStr(acf[`before_after_${i}_metric`]);
      const before = decodeStr(acf[`before_after_${i}_before`]);
      const after = decodeStr(acf[`before_after_${i}_after`]);
      if (metric || before || after) {
        beforeAfter.push({ metric, before, after });
      }
    }
  }

  const transformationSteps: CaseStudyItem["transformationSteps"] = [];
  if (Array.isArray(acf.transformation_steps)) {
    for (const row of acf.transformation_steps) {
      if (!row || typeof row !== "object") continue;
      const title = decodeStr(row.title);
      const description = decodeStr(row.description);
      if (title || description) {
        transformationSteps.push({
          step: decodeOpt(row.step),
          title,
          description,
        });
      }
    }
  } else {
    for (let i = 1; i <= 8; i++) {
      const title = decodeStr(acf[`transformation_${i}_title`]);
      const description = decodeStr(acf[`transformation_${i}_description`]);
      if (title || description) {
        transformationSteps.push({
          step: decodeOpt(acf[`transformation_${i}_step`]),
          title,
          description,
        });
      }
    }
  }

  const speakingPhotos: string[] = Array.isArray(acf.speaking_photos)
    ? acf.speaking_photos
        .map((photo: any) => resolveImageUrl(photo, mediaMap))
        .filter(Boolean)
    : [];
  if (speakingPhotos.length === 0) {
    for (let i = 1; i <= 8; i++) {
      const photo = resolveImageUrl(acf[`speaking_photo_${i}`], mediaMap);
      if (photo) speakingPhotos.push(photo);
    }
  }

  const podcastCovers: CaseStudyItem["podcastCovers"] = [];
  if (Array.isArray(acf.podcast_covers)) {
    for (const row of acf.podcast_covers) {
      if (!row || typeof row !== "object") continue;
      const title = decodeStr(row.title);
      const image = resolveImageUrl(row.image, mediaMap);
      if (title || image) {
        podcastCovers.push({
          episode: decodeOpt(row.episode),
          title,
          image,
          guest: decodeOpt(row.guest),
        });
      }
    }
  } else {
    for (let i = 1; i <= 6; i++) {
      const title = decodeStr(acf[`podcast_${i}_title`]);
      const image = resolveImageUrl(acf[`podcast_${i}_image`], mediaMap);
      if (title || image) {
        podcastCovers.push({
          episode: decodeOpt(acf[`podcast_${i}_episode`]),
          title,
          image,
          guest: decodeOpt(acf[`podcast_${i}_guest`]),
        });
      }
    }
  }

  const socialComments: CaseStudyItem["socialComments"] = [];
  if (Array.isArray(acf.social_comments)) {
    for (const row of acf.social_comments) {
      if (!row || typeof row !== "object") continue;
      const author = decodeStr(row.author);
      const comment = decodeStr(row.comment);
      if (author || comment) {
        const avatar = resolveImageUrl(row.avatar, mediaMap) || undefined;
        socialComments.push({
          author,
          role: decodeStr(row.role),
          comment,
          ...(avatar ? { avatar } : {}),
          ...(decodeOpt(row.likes) ? { likes: decodeOpt(row.likes) } : {}),
        });
      }
    }
  } else {
    for (let i = 1; i <= 10; i++) {
      const author = decodeStr(acf[`social_comment_${i}_author`]);
      const comment = decodeStr(acf[`social_comment_${i}_comment`]);
      if (author || comment) {
        const avatar = resolveImageUrl(acf[`social_comment_${i}_avatar`], mediaMap) || undefined;
        socialComments.push({
          author,
          role: decodeStr(acf[`social_comment_${i}_role`]),
          comment,
          ...(avatar ? { avatar } : {}),
          ...(decodeOpt(acf[`social_comment_${i}_likes`])
            ? { likes: decodeOpt(acf[`social_comment_${i}_likes`]) }
            : {}),
        });
      }
    }
  }

  // 8. Chart / Analytics & Placement Media Images
  const placement = item.placement || {};
  const analyticsScreenshot = resolveImageUrl(acf.analytics_screenshot, mediaMap);
  const clientAvatar = resolveImageUrl(acf.client_avatar, mediaMap);
  const companyLogo = resolveImageUrl(acf.company_logo, mediaMap);
  const heroImageAcf = resolveImageUrl(acf.hero_image, mediaMap);
  const beforeAfterImage = resolveImageUrl(acf.before_after_image, mediaMap);
  const ourWorkImage = placement.has_config
    ? resolveImageUrl(placement.our_work_image, mediaMap)
    : resolveImageUrl(placement.our_work_image, mediaMap) ||
      resolveImageUrl(acf.our_work_image, mediaMap);
  const homepageImage = placement.has_config
    ? resolveImageUrl(placement.homepage_image, mediaMap)
    : resolveImageUrl(placement.homepage_image, mediaMap) ||
      resolveImageUrl(acf.homepage_image, mediaMap);
  const featuredMediaUrl = item._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "";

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

  const rawUseWpFullSource =
    placement.use_wp_full_source !== undefined
      ? placement.use_wp_full_source
      : acf.use_wp_full_source;
  const useWordPressSource = Boolean(
    rawUseWpFullSource === true ||
      rawUseWpFullSource === 1 ||
      rawUseWpFullSource === "1" ||
      rawUseWpFullSource === "true"
  );

  // 9. Chart Data Points
  const chartData = parseChartData(acf.chart_points ?? acf.chart_data_json, acf);

  // 10. Clean decoded titles, categories, and aliases
  const rawTitle = decodeStr(item.title?.rendered);
  const clientName = decodeStr(acf.client_name);
  const displayTitle =
    rawTitle && rawTitle !== "(no title)" && rawTitle !== "Auto Draft"
      ? rawTitle
      : clientName || decodeStr(acf.headline) || "Case Study";

  const headline = decodeOpt(acf.headline) || (displayTitle !== "Case Study" ? displayTitle : undefined);

  const hasExplicitAliases = acf.aliases !== undefined || item.aliases !== undefined;
  const aliases = hasExplicitAliases
    ? parseStringList(acf.aliases ?? item.aliases)
    : undefined;

  const categories = parseStringList(acf.categories);
  const category = decodeStr(acf.category) || categories[0] || "";

  // When native data defines hero_image (including empty after Remove), never fall back to
  // featured media or placement/avatar thumbnails; only legacy entries without native hero_image do.
  const hasExplicitNativeHeroImage =
    item.has_native_data === true || "hero_image" in customData;
  const showcaseImage = hasExplicitNativeHeroImage
    ? heroImageAcf
    : heroImageAcf ||
      featuredMediaUrl ||
      ourWorkImage ||
      homepageImage ||
      clientAvatar ||
      analyticsScreenshot ||
      "";

  return {
    id: String(item.id),
    slug: item.slug || String(item.id),
    ...(aliases !== undefined ? { aliases } : {}),
    title: displayTitle,
    headline,
    subtitle: decodeOpt(acf.subtitle),
    category,
    ...(categories.length > 0 ? { categories } : {}),
    serviceLines: extractServiceLines(item),
    year: decodeOpt(acf.year),
    image: showcaseImage,
    ourWorkImage: ourWorkImage || undefined,
    homepageImage: homepageImage || undefined,
    showOnHomepage,
    homepageOrder,
    isWordPressSource: true,
    useWordPressSource,
    metrics: decodeStr(acf.hero_metric),
    heroMetricLabel: decodeOpt(acf.hero_metric_label),
    clientName,
    clientRole: decodeOpt(acf.client_role),
    clientCompany: decodeOpt(acf.client_company),
    clientAvatar: clientAvatar || undefined,
    companyLogo: companyLogo || undefined,
    quote: decodeOpt(acf.quote),
    legacyStats: legacyStats.length > 0 ? legacyStats : undefined,
    challengeTitle: decodeOpt(acf.challenge_title),
    challenge: decodeOpt(acf.challenge),
    challengeStats: challengeStats.length > 0 ? challengeStats : undefined,
    objectiveTitle: decodeOpt(acf.objective_title),
    objectiveText: decodeOpt(acf.objective) || decodeOpt(acf.solution),
    objectiveBullets: objectiveBullets.length > 0 ? objectiveBullets : undefined,
    approachTitle: decodeOpt(acf.approach_title),
    approachDescription: decodeOpt(acf.approach_description),
    approachPillars: approachPillars.length > 0 ? approachPillars : undefined,
    postProofEyebrow: decodeOpt(acf.post_proof_eyebrow),
    postProofTitle: decodeOpt(acf.post_proof_title),
    postProofSubtitle: decodeOpt(acf.post_proof_subtitle),
    postScreenshots: postScreenshots.length > 0 ? postScreenshots : undefined,
    resultsStats: resultsStats.length > 0 ? resultsStats : undefined,
    analyticsScreenshot: analyticsScreenshot || undefined,
    chartData: chartData.length > 1 ? chartData : undefined,
    chartTitle: decodeOpt(acf.chart_title),
    chartSubtitle: decodeOpt(acf.chart_subtitle),
    beforeAfter: beforeAfter.length > 0 ? beforeAfter : undefined,
    beforeAfterImage: beforeAfterImage || undefined,
    beforeAfterCaption: decodeOpt(acf.before_after_caption),
    transformationSteps: transformationSteps.length > 0 ? transformationSteps : undefined,
    speakingPhotos: speakingPhotos.length > 0 ? speakingPhotos : undefined,
    speakingTitle: decodeOpt(acf.speaking_title),
    speakingDescription: decodeOpt(acf.speaking_description),
    podcastCovers: podcastCovers.length > 0 ? podcastCovers : undefined,
    podcastTitle: decodeOpt(acf.podcast_title),
    podcastDescription: decodeOpt(acf.podcast_description),
    socialComments: socialComments.length > 0 ? socialComments : undefined,
    socialCommentsTitle: decodeOpt(acf.social_comments_title),
    socialCommentsDescription: decodeOpt(acf.social_comments_description),
    testimonialQuote: decodeOpt(acf.testimonial_quote),
    testimonialAuthor: decodeOpt(acf.testimonial_author),
    seoTitle: decodeOpt(acf.seo_title),
    seoDescription: decodeOpt(acf.seo_description),
    seoImage: resolveImageUrl(acf.seo_image, mediaMap) || undefined,
    noindex: !!acf.seo_noindex,
    content: cleanCaseStudyContent(item.content?.rendered || ""),
    bgColor: decodeOpt(acf.card_bg_color),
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
    if (rawItem?.status && rawItem.status !== "publish") continue;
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
      const base = curated[matchedIdx];
      if (wpCs.useWordPressSource) {
        // Real WordPress source switch ON: render full published WordPress record while keeping aliases active
        curated[matchedIdx] = {
          ...wpCs,
          aliases: wpCs.aliases !== undefined ? wpCs.aliases : base.aliases,
        };
      } else {
        // Merge WordPress placement & artwork controls cleanly onto the curated record (flag OFF)
        const hasWpNoindex =
          rawItem?.has_native_data === true ||
          rawItem?.case_study_data?.seo_noindex !== undefined ||
          rawItem?.acf?.seo_noindex !== undefined;
        curated[matchedIdx] = {
          ...base,
          ...(wpCs.aliases !== undefined ? { aliases: wpCs.aliases } : {}),
          image: wpCs.image ? wpCs.image : base.image,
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
          noindex: hasWpNoindex ? wpCs.noindex : base.noindex,
          isWordPressSource: true,
          useWordPressSource: false,
        };
      }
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
    const legacyTestIds = new Set(["51", "61", "65"]);
    if (Array.isArray(data) && data.length > 0 && !legacyTestIds.has(String(data[0].id))) {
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
          const hasExplicitAvatar =
            Boolean(item?.has_native_data) ||
            Object.prototype.hasOwnProperty.call(item?.acf || {}, "avatar");
          const acfAvatarUrl =
            typeof item?.acf?.avatar === "string"
              ? item.acf.avatar.trim()
              : String(item?.acf?.avatar?.url || "").trim();
          const avatar = hasExplicitAvatar
            ? acfAvatarUrl || undefined
            : acfAvatarUrl ||
              item._embedded?.["wp:featuredmedia"]?.[0]?.source_url ||
              undefined;
          return {
            id: String(item.id),
            quote,
            author,
            role: decodeHtmlEntities(String(item.acf?.author_role || "").trim()),
            company: decodeHtmlEntities(String(item.acf?.company || "").trim()),
            avatar,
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