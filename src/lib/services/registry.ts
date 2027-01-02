import {
  authorityBuildingData,
  DeliverableCard,
  UnlockItem,
  StatItem,
  WorkflowStep,
} from "./authorityBuildingData";
import { contentEngineData } from "./contentEngineData";
import { demandAccelerationData } from "./demandAccelerationData";
import { digitalPresenceData } from "./digitalPresenceData";
import { employerBrandingData } from "./employerBrandingData";

export type CoreServiceSlug =
  | "authority-building"
  | "content-engine"
  | "demand-acceleration"
  | "digital-presence"
  | "employer-branding";

export interface NormalizedServiceData {
  slug: CoreServiceSlug;
  title: string;
  deliverables: {
    headingPart1?: string;
    headingHighlight: string;
    headingPart2?: string;
    subtitle: string;
    cards: DeliverableCard[];
  };
  unlock: {
    headingPart1: string;
    headingHighlight: string;
    headingPart2?: string;
    subtitle: string;
    ctaText: string;
    ctaHref: string;
    items: UnlockItem[];
  };
  stats: StatItem[];
  workflow: {
    headingHighlight: string;
    headingPart2: string;
    subtitle: string;
    steps: WorkflowStep[];
  };
}

export interface ServiceRegistryEntry {
  slug: CoreServiceSlug;
  name: string;
  defaultTitle: string;
  defaultDescription: string;
  deliverables: { title: string; description: string }[];
  steps: { number: string; title: string; description: string }[];
  deliverablesHeadingVariant: "authority" | "default";
  unlockHighlightInline: boolean;
  data: NormalizedServiceData;
}

export const SERVICE_SLUG_REDIRECTS: Record<string, CoreServiceSlug> = {
  "digital-presence-2": "digital-presence",
};

export function getServiceRedirectTarget(
  slug: string
): CoreServiceSlug | undefined {
  if (Object.prototype.hasOwnProperty.call(SERVICE_SLUG_REDIRECTS, slug)) {
    return SERVICE_SLUG_REDIRECTS[slug];
  }
  return undefined;
}

export const SERVICE_REGISTRY: Record<CoreServiceSlug, ServiceRegistryEntry> = {
  "authority-building": {
    slug: "authority-building",
    name: authorityBuildingData.title,
    defaultTitle: "Authority Building | Services",
    defaultDescription:
      "We build you into the most recognized voice in your industry, through personal branding strategy, media placements, and long-form conversations that compound into trust.",
    deliverables: authorityBuildingData.deliverables.cards,
    steps: authorityBuildingData.workflow.steps,
    deliverablesHeadingVariant: "authority",
    unlockHighlightInline: false,
    data: {
      slug: "authority-building",
      title: authorityBuildingData.title,
      deliverables: authorityBuildingData.deliverables,
      unlock: authorityBuildingData.unlock,
      stats: authorityBuildingData.stats,
      workflow: authorityBuildingData.workflow,
    },
  },
  "content-engine": {
    slug: "content-engine",
    name: contentEngineData.title,
    defaultTitle: "Content Engine | Services",
    defaultDescription:
      "We turn scattered, one-off content into a system, a mix of organic social, produced video, and authentic in-house UGC that keeps working long after it's published.",
    deliverables: contentEngineData.deliverables.cards,
    steps: contentEngineData.workflow.steps,
    deliverablesHeadingVariant: "default",
    unlockHighlightInline: false,
    data: {
      slug: "content-engine",
      title: contentEngineData.title,
      deliverables: contentEngineData.deliverables,
      unlock: contentEngineData.unlock,
      stats: contentEngineData.stats,
      workflow: contentEngineData.workflow,
    },
  },
  "demand-acceleration": {
    slug: "demand-acceleration",
    name: demandAccelerationData.title,
    defaultTitle: "Demand Acceleration | Services",
    defaultDescription:
      "For businesses that need pipeline now, not eventually. We convert attention into measurable demand through performance campaigns, OTT/TV placements, and outdoor advertising backed by creative built to perform.",
    deliverables: demandAccelerationData.deliverables.cards,
    steps: demandAccelerationData.workflow.steps,
    deliverablesHeadingVariant: "default",
    unlockHighlightInline: false,
    data: {
      slug: "demand-acceleration",
      title: demandAccelerationData.title,
      deliverables: demandAccelerationData.deliverables,
      unlock: demandAccelerationData.unlock,
      stats: demandAccelerationData.stats,
      workflow: demandAccelerationData.workflow,
    },
  },
  "digital-presence": {
    slug: "digital-presence",
    name: digitalPresenceData.title,
    defaultTitle: "Digital Presence | Services",
    defaultDescription:
      "We build a digital home that converts a stranger's first impression into trust within seconds, fast, credible, and built to rank. This is the foundation every other solution sends its traffic back to.",
    deliverables: digitalPresenceData.deliverables.cards,
    steps: digitalPresenceData.workflow.steps,
    deliverablesHeadingVariant: "default",
    unlockHighlightInline: false,
    data: {
      slug: "digital-presence",
      title: digitalPresenceData.title,
      deliverables: digitalPresenceData.deliverables,
      unlock: digitalPresenceData.unlock,
      stats: digitalPresenceData.stats,
      workflow: digitalPresenceData.workflow,
    },
  },
  "employer-branding": {
    slug: "employer-branding",
    name: employerBrandingData.title,
    defaultTitle: "Employer Branding | Services",
    defaultDescription:
      "We make your company a place top talent actively wants to join, using the same personal branding, video, and PR playbook that builds customer trust, pointed instead at the people you're hiring.",
    deliverables: employerBrandingData.deliverables.cards,
    steps: employerBrandingData.workflow.steps,
    deliverablesHeadingVariant: "default",
    unlockHighlightInline: true,
    data: {
      slug: "employer-branding",
      title: employerBrandingData.title,
      deliverables: employerBrandingData.deliverables,
      unlock: employerBrandingData.unlock,
      stats: employerBrandingData.stats,
      workflow: employerBrandingData.workflow,
    },
  },
};

export const CORE_SERVICE_SLUGS = Object.keys(
  SERVICE_REGISTRY
) as CoreServiceSlug[];

export function getServiceRegistryEntry(
  slug: string
): ServiceRegistryEntry | undefined {
  if (Object.prototype.hasOwnProperty.call(SERVICE_REGISTRY, slug)) {
    return SERVICE_REGISTRY[slug as CoreServiceSlug];
  }
  return undefined;
}
