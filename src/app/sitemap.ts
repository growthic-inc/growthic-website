import { MetadataRoute } from "next";
import { getCaseStudies, getBlogPosts, getServices, getJobOpenings } from "@/lib/wordpress";
import { FRONTEND_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [caseStudies, blogs, services, jobs] = await Promise.all([
    getCaseStudies().catch(() => []),
    getBlogPosts().catch(() => []),
    getServices().catch(() => []),
    getJobOpenings().catch(() => []),
  ]);

  const byUrl = new Map<string, MetadataRoute.Sitemap[number]>();

  const addEntry = (
    route: string,
    opts: {
      lastModified?: Date;
      changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
      priority: number;
    }
  ) => {
    const normalized = route.startsWith("/") ? route : `/${route}`;
    const url = `${FRONTEND_URL}${normalized === "/" ? "" : normalized}`;
    if (!byUrl.has(url)) {
      byUrl.set(url, {
        url,
        lastModified: opts.lastModified || new Date(),
        changeFrequency: opts.changeFrequency,
        priority: opts.priority,
      });
    }
  };

  // 1. Static Core Landing Pages
  const staticPaths = [
    "/",
    "/about",
    "/team-and-culture",
    "/services",
    "/services/authority-building",
    "/services/digital-presence",
    "/services/content-engine",
    "/services/demand-acceleration",
    "/services/employer-branding",
    "/case-studies",
    "/blogs",
    "/career",
    "/contact",
    "/privacy",
    "/terms",
    "/refund-policy",
  ];

  for (const route of staticPaths) {
    addEntry(route, {
      changeFrequency: route === "/" ? "daily" : "weekly",
      priority: route === "/" ? 1.0 : route.startsWith("/services/") ? 0.9 : 0.8,
    });
  }

  // 2. Dynamic WordPress Case Studies (excluding noindex)
  for (const cs of caseStudies.filter((item) => !item.noindex)) {
    addEntry(`/case-studies/${cs.slug}`, {
      changeFrequency: "weekly",
      priority: 0.85,
    });
  }

  // 3. Dynamic WordPress Blog Articles
  for (const post of blogs) {
    addEntry(`/blogs/${post.slug}`, {
      lastModified: new Date(post.date || Date.now()),
      changeFrequency: "weekly",
      priority: 0.75,
    });
  }

  // 4. Dynamic WordPress Services (deduplicated against static routes)
  for (const s of services) {
    if (!s.slug || s.slug.endsWith("-2")) continue;
    addEntry(`/services/${s.slug}`, {
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  // 5. Dynamic WordPress Career Openings
  for (const job of jobs) {
    addEntry(`/career/${job.id}`, {
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return Array.from(byUrl.values());
}
