import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getServiceJsonLd } from "@/lib/seo";
import * as authorityPage from "@/app/services/authority-building/page";
import * as contentEnginePage from "@/app/services/content-engine/page";
import * as demandAccelerationPage from "@/app/services/demand-acceleration/page";
import * as digitalPresencePage from "@/app/services/digital-presence/page";
import * as employerBrandingPage from "@/app/services/employer-branding/page";

const redirectCalls: string[] = [];
let notFoundCalls = 0;

vi.mock("next/navigation", () => ({
  permanentRedirect: (target: string) => {
    redirectCalls.push(target);
    throw new Error(`NEXT_REDIRECT:${target}`);
  },
  notFound: () => {
    notFoundCalls += 1;
    throw new Error("NEXT_NOT_FOUND");
  },
}));

import ServiceDetailPage, {
  generateMetadata as generateSlugMetadata,
  generateStaticParams,
} from "@/app/services/[slug]/page";

const EXPECTED_CORE_SERVICES = [
  {
    slug: "authority-building",
    title: "Authority Building | Services",
    description:
      "We build you into the most recognized voice in your industry, through personal branding strategy, media placements, and long-form conversations that compound into trust.",
    staticModule: authorityPage,
  },
  {
    slug: "content-engine",
    title: "Content Engine | Services",
    description:
      "We turn scattered, one-off content into a system, a mix of organic social, produced video, and authentic in-house UGC that keeps working long after it's published.",
    staticModule: contentEnginePage,
  },
  {
    slug: "demand-acceleration",
    title: "Demand Acceleration | Services",
    description:
      "For businesses that need pipeline now, not eventually. We convert attention into measurable demand through performance campaigns, OTT/TV placements, and outdoor advertising backed by creative built to perform.",
    staticModule: demandAccelerationPage,
  },
  {
    slug: "digital-presence",
    title: "Digital Presence | Services",
    description:
      "We build a digital home that converts a stranger's first impression into trust within seconds, fast, credible, and built to rank. This is the foundation every other solution sends its traffic back to.",
    staticModule: digitalPresencePage,
  },
  {
    slug: "employer-branding",
    title: "Employer Branding | Services",
    description:
      "We make your company a place top talent actively wants to join, using the same personal branding, video, and PR playbook that builds customer trust, pointed instead at the people you're hiring.",
    staticModule: employerBrandingPage,
  },
] as const;

beforeEach(() => {
  delete process.env.WORDPRESS_API_URL;
  delete process.env.NEXT_PUBLIC_WORDPRESS_URL;
});

afterEach(() => {
  redirectCalls.length = 0;
  notFoundCalls = 0;
  delete process.env.WORDPRESS_API_URL;
  delete process.env.NEXT_PUBLIC_WORDPRESS_URL;
});

describe("services routing, metadata, JSON-LD, redirects, and 404s", () => {
  it("generates static params solely for the 5 canonical core services", async () => {
    const params = await generateStaticParams();
    expect(params.map((p) => p.slug).sort()).toEqual(
      EXPECTED_CORE_SERVICES.map((s) => s.slug).sort()
    );
  });

  it("produces expected metadata and canonical URLs for every core service route", async () => {
    for (const svc of EXPECTED_CORE_SERVICES) {
      const meta = await svc.staticModule.generateMetadata();
      expect(meta.title).toBe(svc.title);
      expect(meta.description).toBe(svc.description);
      expect(meta.alternates?.canonical).toBe(
        `https://thegrowthic.com/services/${svc.slug}`
      );
      expect(meta.openGraph?.title).toBe(`${svc.title} | Growthic`);
    }
  });

  it("permanently redirects /services/digital-presence-2 to /services/digital-presence", async () => {
    const meta = await generateSlugMetadata({
      params: Promise.resolve({ slug: "digital-presence-2" }),
    });
    expect(meta.alternates?.canonical).toBe(
      "https://thegrowthic.com/services/digital-presence"
    );

    await expect(
      ServiceDetailPage({
        params: Promise.resolve({ slug: "digital-presence-2" }),
      })
    ).rejects.toThrow("NEXT_REDIRECT:/services/digital-presence");
    expect(redirectCalls).toEqual(["/services/digital-presence"]);
  });

  it("returns 404 notFound and safe fallback title for unknown service slugs", async () => {
    const meta = await generateSlugMetadata({
      params: Promise.resolve({ slug: "non-existent-service" }),
    });
    expect(meta.title).toBe("Service Not Found");

    await expect(
      ServiceDetailPage({
        params: Promise.resolve({ slug: "non-existent-service" }),
      })
    ).rejects.toThrow("NEXT_NOT_FOUND");
    expect(notFoundCalls).toBe(1);
  });

  it("builds valid Service + BreadcrumbList + HowTo JSON-LD graph", () => {
    const jsonLd = getServiceJsonLd({
      name: "Authority Building",
      description: "Authority description",
      slug: "authority-building",
      serviceType: "Authority Building",
      deliverables: [{ title: "LinkedIn Executive Positioning", description: "Desc" }],
      steps: [{ number: "01", title: "Discovery", description: "Step desc" }],
      faqs: [{ question: "Q1?", answer: "A1." }],
    });

    expect(jsonLd["@context"]).toBe("https://schema.org");
    const types = jsonLd["@graph"].map((node: Record<string, unknown>) => node["@type"]);
    expect(types).toContain("Service");
    expect(types).toContain("BreadcrumbList");
    expect(types).toContain("HowTo");
    // SHOW_FAQS is false right now, so FAQPage stays omitted while hidden
    expect(types).not.toContain("FAQPage");
  });
});
