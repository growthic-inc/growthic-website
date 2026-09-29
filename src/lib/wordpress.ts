import {
  BlogPost,
  ServiceItem,
  CaseStudyItem,
  TestimonialItem,
  FaqItem,
} from "./types";
import {
  blogPostsData,
  servicesData,
  caseStudiesData,
  testimonialsData,
  faqsData,
} from "./mockData";

const WP_API_URL = process.env.WORDPRESS_API_URL || process.env.NEXT_PUBLIC_WORDPRESS_URL || "";

/**
 * Unified fetcher for WordPress REST API with fallback to mock data.
 */
export async function getBlogPosts(): Promise<BlogPost[]> {
  if (!WP_API_URL) {
    return blogPostsData;
  }

  try {
    const res = await fetch(`${WP_API_URL}/wp-json/wp/v2/posts?_embed&per_page=10`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) throw new Error("Failed to fetch WP posts");
    const posts = await res.json();

    return posts.map((post: any) => ({
      id: String(post.id),
      title: post.title?.rendered || "Untitled",
      slug: post.slug,
      excerpt: post.excerpt?.rendered?.replace(/<[^>]+>/g, "") || "",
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
    }));
  } catch (err) {
    console.warn("WordPress fetch failed, using fallback mock data:", err);
    return blogPostsData;
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const posts = await getBlogPosts();
  return posts.find((p) => p.slug === slug) || null;
}

export async function getServices(): Promise<ServiceItem[]> {
  return servicesData;
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  return servicesData.find((s) => s.slug === slug) || null;
}

export async function getCaseStudies(): Promise<CaseStudyItem[]> {
  return caseStudiesData;
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  return testimonialsData;
}

export async function getFaqs(): Promise<FaqItem[]> {
  return faqsData;
}