import type { Metadata } from "next";
import { SHOW_FAQS } from "@/lib/features";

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
 * Recursively replaces WordPress backend page/entity URLs with public frontend domain URLs
 * while leaving WordPress media asset URLs (/wp-content/) intact on CMS_URL.
 */
function rewriteCmsString(value: string): string {
  if (!CMS_URL || !value.includes(CMS_URL)) return value;
  const escaped = CMS_URL.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`${escaped}(?!\\/wp-content\\/)`, "g");
  return value.replace(pattern, FRONTEND_URL);
}

export function sanitizeHeadlessUrls<T>(data: T): T {
  if (!data) return data;
  if (typeof data === "string") {
    return rewriteCmsString(data) as unknown as T;
  }
  if (Array.isArray(data)) {
    return data.map((item) => sanitizeHeadlessUrls(item)) as unknown as T;
  }
  if (typeof data === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(data as Record<string, unknown>)) {
      out[k] = sanitizeHeadlessUrls(v);
    }
    return out as T;
  }
  return data;
}

/**
 * Normalizes page titles so Next.js root layout's "%s | Growthic" template never
 * appends "| Growthic" twice when a Yoast SEO title or explicit title already contains it.
 */
export function resolveSeoTitle(rawTitle: string): {
  metadataTitle: Metadata["title"];
  fullTitle: string;
} {
  let cleaned = (rawTitle || "Growthic").replace(/\s+/g, " ").trim();
  // Deduplicate repeated trailing brand segments such as "| Growthic | Growthic"
  cleaned = cleaned.replace(/(\s*[|\-–]\s*Growthic){2,}$/i, " | Growthic");

  if (/\bgrowthic\b/i.test(cleaned)) {
    return {
      metadataTitle: { absolute: cleaned },
      fullTitle: cleaned,
    };
  }

  return {
    metadataTitle: cleaned,
    fullTitle: `${cleaned} | Growthic`,
  };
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
  const rawTitle = clean.title || clean.og_title || fallback.title;
  const { metadataTitle, fullTitle } = resolveSeoTitle(rawTitle);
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
        alt: fullTitle,
      }))
    : fallback.image
    ? [
        {
          url: fallback.image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ]
    : [];

  return {
    title: metadataTitle,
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
      title: resolveSeoTitle(clean.og_title || rawTitle).fullTitle,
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
      title: resolveSeoTitle(clean.twitter_title || clean.og_title || rawTitle).fullTitle,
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
  const { metadataTitle, fullTitle } = resolveSeoTitle(options.title);
  const images = options.image
    ? [
        {
          url: options.image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ]
    : [];

  return {
    title: metadataTitle,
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
      title: fullTitle,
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
      title: fullTitle,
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
    address: {
      "@type": "PostalAddress",
      streetAddress: "1201, Pearl Omaxe Tower, Netaji Subhash Place",
      addressLocality: "Delhi",
      postalCode: "110034",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.linkedin.com/company/thegrowthic/",
      "https://twitter.com/thegrowthic",
    ],
  };
}

interface ServiceJsonLdInput {
  name: string;
  description: string;
  slug: string;
  serviceType?: string;
  deliverables?: { title: string; description: string }[];
  steps?: { number: string; title: string; description: string }[];
  faqs?: { question: string; answer: string }[];
}

/**
 * Connected Service + BreadcrumbList + HowTo + optional FAQPage JSON-LD graph
 * engineered for Google Search rich results and AI Answer Engines.
 */
export function getServiceJsonLd(input: ServiceJsonLdInput) {
  const path = `/services/${input.slug}`;
  const url = `${FRONTEND_URL}${path}`;

  const graph: Record<string, any>[] = [
    {
      "@type": "Service",
      "@id": `${url}/#service`,
      name: input.name,
      serviceType: input.serviceType || input.name,
      description: input.description,
      url,
      areaServed: "Worldwide",
      provider: {
        "@id": `${FRONTEND_URL}/#organization`,
      },
      ...(input.deliverables && input.deliverables.length > 0
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${input.name} Deliverables`,
              itemListElement: input.deliverables.map((item) => ({
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: item.title,
                  description: item.description,
                },
              })),
            },
          }
        : {}),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: FRONTEND_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${FRONTEND_URL}/services`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: input.name,
          item: url,
        },
      ],
    },
  ];

  if (input.steps && input.steps.length > 0) {
    graph.push({
      "@type": "HowTo",
      "@id": `${url}/#process`,
      name: `How Growthic delivers ${input.name}`,
      description: input.description,
      step: input.steps.map((step, idx) => ({
        "@type": "HowToStep",
        position: idx + 1,
        name: step.title,
        text: step.description,
      })),
    });
  }

  if (SHOW_FAQS && input.faqs && input.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}/#faq`,
      mainEntity: input.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/**
 * Structured CollectionPage + ItemList Schema for /services catalog
 */
export function getServicesCatalogJsonLd(
  items: { name: string; description: string; slug: string }[]
) {
  const url = `${FRONTEND_URL}/services`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}/#webpage`,
        url,
        name: "Growthic Services & Brand Architecture Catalog",
        description:
          "Explore Growthic's specialized capabilities across authority building, digital presence, content engines, demand acceleration, and employer branding.",
        isPartOf: { "@id": `${FRONTEND_URL}/#organization` },
      },
      {
        "@type": "ItemList",
        "@id": `${url}/#services-list`,
        itemListElement: items.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Service",
            name: item.name,
            description: item.description,
            url: `${FRONTEND_URL}/services/${item.slug}`,
          },
        })),
      },
    ],
  };
}

function buildBreadcrumbList(crumbs: { name: string; path: string }[], idUrl: string) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${idUrl}/#breadcrumb`,
    itemListElement: crumbs.map((c, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: c.name,
      item: c.path.startsWith("http") ? c.path : `${FRONTEND_URL}${c.path === "/" ? "" : c.path}`,
    })),
  };
}

/**
 * Homepage WebSite + optional FAQPage schema for AI/search engine extraction
 */
export function getHomeJsonLd(faqs: { question: string; answer: string }[] = []) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": `${FRONTEND_URL}/#website`,
      url: FRONTEND_URL,
      name: "Growthic",
      description:
        "Growthic engineers founder authority, content engines, brand architecture, and demand acceleration systems for scaling companies.",
      publisher: { "@id": `${FRONTEND_URL}/#organization` },
    },
  ];

  if (SHOW_FAQS && faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${FRONTEND_URL}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/**
 * Generic typed WebPage + BreadcrumbList schema (AboutPage, ContactPage, CollectionPage, etc.)
 */
export function getWebPageJsonLd(input: {
  path: string;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
}) {
  const url = `${FRONTEND_URL}${input.path === "/" ? "" : input.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": input.type || "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: input.name,
        description: input.description,
        isPartOf: { "@id": `${FRONTEND_URL}/#organization` },
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: input.name, path: input.path },
        ],
        url
      ),
    ],
  };
}

/**
 * Structured CollectionPage + ItemList + BreadcrumbList schema for /case-studies and /blogs archives
 */
export function getCollectionPageJsonLd(input: {
  path: string;
  name: string;
  description: string;
  items: { name: string; description?: string; path: string; image?: string }[];
}) {
  const url = `${FRONTEND_URL}${input.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}/#webpage`,
        url,
        name: input.name,
        description: input.description,
        isPartOf: { "@id": `${FRONTEND_URL}/#organization` },
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: input.name, path: input.path },
        ],
        url
      ),
      ...(input.items.length > 0
        ? [
            {
              "@type": "ItemList",
              "@id": `${url}/#items`,
              itemListElement: input.items.slice(0, 20).map((item, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: item.name,
                url: `${FRONTEND_URL}${item.path}`,
                ...(item.description ? { description: item.description } : {}),
                ...(item.image ? { image: item.image } : {}),
              })),
            },
          ]
        : []),
    ],
  };
}

/**
 * Structured Article + BreadcrumbList schema for /our-work/[slug]
 */
export function getCaseStudyJsonLd(input: {
  slug: string;
  title: string;
  description: string;
  image?: string;
  clientName?: string;
  category?: string;
  year?: string;
}) {
  const path = `/our-work/${input.slug}`;
  const url = `${FRONTEND_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}/#article`,
        mainEntityOfPage: url,
        headline: input.title,
        description: input.description,
        ...(input.image ? { image: [input.image] } : {}),
        ...(input.year ? { datePublished: `${input.year}-01-01` } : {}),
        author: { "@id": `${FRONTEND_URL}/#organization` },
        publisher: { "@id": `${FRONTEND_URL}/#organization` },
        ...(input.category ? { articleSection: input.category } : {}),
        ...(input.clientName
          ? {
              about: {
                "@type": "Organization",
                name: input.clientName,
              },
            }
          : {}),
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: "Our Work", path: "/our-work" },
          { name: input.title, path },
        ],
        url
      ),
    ],
  };
}

/**
 * Structured BlogPosting + BreadcrumbList fallback schema for /blogs/[slug]
 */
export function getBlogPostJsonLd(input: {
  slug: string;
  title: string;
  description: string;
  image?: string;
  author?: string;
  datePublished?: string;
  category?: string;
}) {
  const path = `/blogs/${input.slug}`;
  const url = `${FRONTEND_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}/#article`,
        mainEntityOfPage: url,
        headline: input.title,
        description: input.description,
        ...(input.image ? { image: [input.image] } : {}),
        ...(input.datePublished ? { datePublished: input.datePublished } : {}),
        author: input.author
          ? { "@type": "Person", name: input.author }
          : { "@id": `${FRONTEND_URL}/#organization` },
        publisher: { "@id": `${FRONTEND_URL}/#organization` },
        ...(input.category ? { articleSection: input.category } : {}),
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: "Blogs", path: "/blogs" },
          { name: input.title, path },
        ],
        url
      ),
    ],
  };
}

/**
 * Structured JobPosting + BreadcrumbList schema for /career/[slug].
 * Returns null if neither a real location nor an explicit remote flag exists
 * so search engines never receive fabricated job metadata.
 */
export function getJobPostingJsonLd(input: {
  id: string;
  title: string;
  description: string;
  category?: string;
  datePosted?: string;
  validThrough?: string;
  employmentType?: string;
  location?: string;
  isRemote?: boolean;
}) {
  const hasRealLocation = Boolean(
    input.location && input.location.trim().toLowerCase() !== "remote"
  );
  const hasRemote = Boolean(input.isRemote);

  if (!hasRealLocation && !hasRemote) {
    return null;
  }

  const path = `/career/${input.id}`;
  const url = `${FRONTEND_URL}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "JobPosting",
        "@id": `${url}/#job`,
        title: input.title,
        description: input.description,
        ...(input.datePosted ? { datePosted: input.datePosted } : {}),
        ...(input.validThrough ? { validThrough: input.validThrough } : {}),
        ...(input.employmentType ? { employmentType: input.employmentType } : {}),
        hiringOrganization: {
          "@type": "Organization",
          name: "Growthic",
          sameAs: FRONTEND_URL,
        },
        ...(hasRemote ? { jobLocationType: "TELECOMMUTE" } : {}),
        ...(hasRealLocation && input.location
          ? {
              jobLocation: {
                "@type": "Place",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: input.location.trim(),
                  addressCountry: "IN",
                },
              },
            }
          : {}),
        ...(input.category ? { occupationalCategory: input.category } : {}),
      },
      buildBreadcrumbList(
        [
          { name: "Home", path: "/" },
          { name: "Careers", path: "/career" },
          { name: input.title, path },
        ],
        url
      ),
    ],
  };
}
