import type { Metadata } from "next";

export const FRONTEND_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://thegrowthic.com"
).replace(/\/$/, "");

export const CMS_URL = (
  process.env.WORDPRESS_API_URL ||
  process.env.NEXT_PUBLIC_WORDPRESS_URL ||
  "https://aliceblue-turkey-964428.hostingersite.com"
)
  .replace(/\/wp-json\/?$/, "")
  .replace(/\/$/, "");

/**
 * Recursively replaces WordPress backend URLs with public frontend domain URLs
 * preventing domain poisoning in canonical tags, OpenGraph, and JSON-LD schema.
 */
export function sanitizeHeadlessUrls<T>(data: T): T {
  if (!data) return data;
  try {
    const rawString = JSON.stringify(data);
    const sanitized = rawString.replaceAll(CMS_URL, FRONTEND_URL);
    return JSON.parse(sanitized);
  } catch {
    return data;
  }
}

interface FallbackMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  author?: string;
  noindex?: boolean;
}

/**
 * Maps WordPress Yoast REST output (yoast_head_json) into Next.js 16 Metadata,
 * falling back gracefully to provided defaults if Yoast is not enabled.
 */
export function mapYoastToMetadata(
  yoast: any,
  fallback: FallbackMetadataOptions
): Metadata {
  const canonicalUrl = `${FRONTEND_URL}${fallback.path.startsWith("/") ? fallback.path : `/${fallback.path}`}`;

  if (!yoast) {
    return buildPageMetadata(fallback);
  }

  const clean = sanitizeHeadlessUrls(yoast);
  const title = clean.title || clean.og_title || fallback.title;
  const description = clean.description || clean.og_description || fallback.description;

  const isNoindex =
    fallback.noindex ||
    clean.robots?.index === "noindex" ||
    clean.robots?.index === false;

  const isNofollow =
    clean.robots?.follow === "nofollow" || clean.robots?.follow === false;

  // Extract social image from Yoast or fallback
  const ogImages = clean.og_image && Array.isArray(clean.og_image) && clean.og_image.length > 0
    ? clean.og_image.map((img: any) => ({
        url: img.url,
        width: img.width || 1200,
        height: img.height || 630,
        alt: title,
      }))
    : fallback.image
    ? [
        {
          url: fallback.image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ]
    : [];

  return {
    title,
    description,
    alternates: {
      canonical: clean.canonical || canonicalUrl,
    },
    robots: {
      index: !isNoindex,
      follow: !isNofollow,
      googleBot: {
        index: !isNoindex,
        follow: !isNofollow,
        "max-video-preview": clean.robots?.["max-video-preview"] ? -1 : undefined,
        "max-image-preview": (clean.robots?.["max-image-preview"] as any) || "large",
        "max-snippet": clean.robots?.["max-snippet"] ? -1 : undefined,
      },
    },
    openGraph: {
      title: clean.og_title || title,
      description: clean.og_description || description,
      url: clean.og_url || canonicalUrl,
      siteName: clean.og_site_name || "Growthic",
      type: fallback.type || (clean.og_type as any) || "article",
      publishedTime: fallback.publishedTime,
      authors: fallback.author ? [fallback.author] : undefined,
      images: ogImages,
    },
    twitter: {
      card: (clean.twitter_card as any) || "summary_large_image",
      title: clean.twitter_title || clean.og_title || title,
      description: clean.twitter_description || clean.og_description || description,
      images: clean.twitter_image
        ? [clean.twitter_image]
        : ogImages.length > 0
        ? [ogImages[0].url]
        : undefined,
    },
  };
}

/**
 * Builds native Next.js 16 Metadata for pages, case studies, and services,
 * respecting optional editor overrides (SEO title, meta description, share image).
 */
export function buildPageMetadata(options: FallbackMetadataOptions): Metadata {
  const canonicalUrl = `${FRONTEND_URL}${options.path.startsWith("/") ? options.path : `/${options.path}`}`;
  const images = options.image
    ? [
        {
          url: options.image,
          width: 1200,
          height: 630,
          alt: options.title,
        },
      ]
    : [];

  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: !options.noindex,
      follow: !options.noindex,
      googleBot: {
        index: !options.noindex,
        follow: !options.noindex,
        "max-image-preview": "large",
      },
    },
    openGraph: {
      title: options.title,
      description: options.description,
      url: canonicalUrl,
      siteName: "Growthic",
      type: options.type || "website",
      publishedTime: options.publishedTime,
      authors: options.author ? [options.author] : undefined,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: options.title,
      description: options.description,
      images: images.length > 0 ? [images[0].url] : undefined,
    },
  };
}

/**
 * Structured Organization Schema (JSON-LD) for Google Knowledge Graph
 */
export function getOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${FRONTEND_URL}/#organization`,
    name: "Growthic",
    url: FRONTEND_URL,
    logo: {
      "@type": "ImageObject",
      url: `${FRONTEND_URL}/favicon.ico`,
      caption: "Growthic",
    },
    description:
      "Growthic is a growth and brand architecture partner for high-growth tech founders, executives, and scaling enterprises.",
    sameAs: [
      "https://www.linkedin.com/company/thegrowthic/",
      "https://twitter.com/thegrowthic",
    ],
  };
}
