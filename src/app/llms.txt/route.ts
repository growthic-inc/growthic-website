import { NextResponse } from "next/server";
import { FRONTEND_URL } from "@/lib/seo";
import {
  getBlogPosts,
  getCaseStudies,
  getServiceShowcaseConfig,
} from "@/lib/wordpress";
import { authorityBuildingData } from "@/lib/services/authorityBuildingData";
import { contentEngineData } from "@/lib/services/contentEngineData";
import { demandAccelerationData } from "@/lib/services/demandAccelerationData";
import { digitalPresenceData } from "@/lib/services/digitalPresenceData";
import { employerBrandingData } from "@/lib/services/employerBrandingData";

export const revalidate = 300;

export async function GET() {
  const [caseStudies, blogs, showcaseConfig] = await Promise.all([
    getCaseStudies().catch(() => []),
    getBlogPosts().catch(() => []),
    getServiceShowcaseConfig().catch(() => []),
  ]);

  const showcaseBySlug = new Map(
    showcaseConfig.map((item) => [item.slug.toLowerCase(), item])
  );

  const coreServices = [
    {
      slug: "authority-building",
      name: authorityBuildingData.title,
      summary: authorityBuildingData.subtitle,
      steps: authorityBuildingData.workflow.steps,
    },
    {
      slug: "content-engine",
      name: contentEngineData.title,
      summary: contentEngineData.subtitle,
      steps: contentEngineData.workflow.steps,
    },
    {
      slug: "demand-acceleration",
      name: demandAccelerationData.title,
      summary: demandAccelerationData.subtitle,
      steps: demandAccelerationData.workflow.steps,
    },
    {
      slug: "digital-presence",
      name: digitalPresenceData.title,
      summary: digitalPresenceData.subtitle,
      steps: digitalPresenceData.workflow.steps,
    },
    {
      slug: "employer-branding",
      name: employerBrandingData.title,
      summary: employerBrandingData.subtitle,
      steps: employerBrandingData.workflow.steps,
    },
  ];

  const lines: string[] = [
    "# Growthic",
    "",
    "> Growthic is a brand, content, and demand architecture partner helping founders, executives, and scaling companies turn expertise into measurable industry authority and pipeline.",
    "",
    `- Website: ${FRONTEND_URL}`,
    `- About: ${FRONTEND_URL}/about`,
    `- Team & Culture: ${FRONTEND_URL}/team-and-culture`,
    `- Services Catalog: ${FRONTEND_URL}/services`,
    `- Case Studies: ${FRONTEND_URL}/case-studies`,
    `- Blogs & Insights: ${FRONTEND_URL}/blogs`,
    `- Careers: ${FRONTEND_URL}/career`,
    `- Contact: ${FRONTEND_URL}/contact`,
    "",
    "## Core Services",
    "",
  ];

  for (const service of coreServices) {
    const wp = showcaseBySlug.get(service.slug);
    const description = wp?.aeoSummary || wp?.seoDescription || service.summary;
    const processSteps = service.steps.map((s) => s.title).join(" -> ");
    lines.push(`### [${service.name}](${FRONTEND_URL}/services/${service.slug})`);
    lines.push(`- Overview: ${description}`);
    lines.push(`- 4-Step Workflow: ${processSteps}`);
    /* Hidden while FAQs are disabled
    if (wp?.faqs && wp.faqs.length > 0) {
      for (const faq of wp.faqs) {
        lines.push(`- Q: ${faq.question} A: ${faq.answer}`);
      }
    }
    */
    lines.push("");
  }

  // Include any additional WP-only service lines added beyond the 5 core slugs
  const coreSlugs = new Set(coreServices.map((s) => s.slug));
  for (const wp of showcaseConfig) {
    if (coreSlugs.has(wp.slug.toLowerCase())) continue;
    lines.push(`### [${wp.name}](${FRONTEND_URL}/services/${wp.slug})`);
    lines.push(`- Overview: ${wp.aeoSummary || wp.seoDescription || wp.description || wp.name}`);
    lines.push("");
  }

  const publicStudies = caseStudies.filter((cs) => !cs.noindex);
  if (publicStudies.length > 0) {
    lines.push("## Selected Case Studies", "");
    for (const cs of publicStudies.slice(0, 12)) {
      const label = cs.clientCompany || cs.clientName || cs.title;
      lines.push(
        `- [${label}](${FRONTEND_URL}/case-studies/${cs.slug}): ${cs.metrics} (${cs.heroMetricLabel || cs.category}). ${cs.subtitle || cs.headline || ""}`
      );
    }
    lines.push("");
  }

  if (blogs.length > 0) {
    lines.push("## Insights & Articles", "");
    for (const post of blogs.slice(0, 12)) {
      lines.push(
        `- [${post.title}](${FRONTEND_URL}/blogs/${post.slug}): ${post.excerpt || ""}`
      );
    }
    lines.push("");
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}
