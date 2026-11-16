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

  // 1. Static Core Landing Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/about",
    "/culture",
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
  ].map((route) => ({
    url: `${FRONTEND_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("daily" as const) : ("weekly" as const),
    priority: route === "" ? 1.0 : route.startsWith("/services/") ? 0.9 : 0.8,
  }));

  // 2. Dynamic WordPress Case Studies
  const caseStudyRoutes: MetadataRoute.Sitemap = caseStudies
    .filter((cs) => !cs.noindex)
    .map((cs) => ({
      url: `${FRONTEND_URL}/case-studies/${cs.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.85,
    }));

  // 3. Dynamic WordPress Blog Articles
  const blogRoutes: MetadataRoute.Sitemap = blogs.map((post) => ({
    url: `${FRONTEND_URL}/blogs/${post.slug}`,
    lastModified: new Date(post.date || Date.now()),
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  // 4. Dynamic WordPress Services
  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${FRONTEND_URL}/services/${s.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // 5. Dynamic WordPress Career Openings
  const jobRoutes: MetadataRoute.Sitemap = jobs.map((job) => ({
    url: `${FRONTEND_URL}/career/${job.id}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...caseStudyRoutes,
    ...blogRoutes,
    ...serviceRoutes,
    ...jobRoutes,
  ];
}
