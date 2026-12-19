export interface DeliverableCard {
  title: string;
  description: string;
  span: number; // 1 or 2
  sticker: string;
  hoverBgColor?: string;
}

export interface UnlockItem {
  id: string;
  title: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface WorkflowStep {
  number: string;
  percentage: number;
  title: string;
  description: string;
}

export interface FeaturedCaseStudy {
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  image: string;
  href: string;
}

export interface FloatingBadge {
  id: string;
  label: string;
  sublabel: string;
  icon: "heart" | "bar-chart" | "trending-up";
  color: string;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export interface DemandAccelerationData {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  heroVideo: {
    videoSrc: string;
    posterSrc: string;
    phoneLeftSrc: string;
    phoneRightSrc: string;
  };
  floatingBadges: FloatingBadge[];
  heroTickerPills: string[];
  hookHeading: string;
  hookParagraph: string;
  categoryPills: {
    label: string;
    borderColor: string;
    bgColor: string;
    textColor: string;
  }[];
  deliverables: {
    headingPart1: string;
    headingHighlight: string;
    headingPart2: string;
    subtitle: string;
    cards: DeliverableCard[];
  };
  unlock: {
    headingPart1: string;
    headingHighlight: string;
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
  caseStudies: {
    heading: string;
    ctaText: string;
    ctaHref: string;
    items: FeaturedCaseStudy[];
  };
  cta: {
    badge: string;
    heading: string;
    primaryBtn: { text: string; href: string };
    secondaryBtn: { text: string; href: string };
  };
}

export const demandAccelerationData: DemandAccelerationData = {
  slug: "demand-acceleration",
  badge: "Solutions",
  title: "Demand Acceleration",
  subtitle:
    "We turn attention into measurable pipeline, fast.",
  heroVideo: {
    videoSrc:
      "https://framerusercontent.com/assets/DEIyNSvDkCTycSrALdypW3goY.mp4",
    posterSrc:
      "https://framerusercontent.com/images/eHIzyJRAjQwdFZt8n3vaevs.png",
    phoneLeftSrc:
      "https://framerusercontent.com/images/q96MJLgaNmhHCRhBWaRF7SxQ.png",
    phoneRightSrc:
      "https://framerusercontent.com/images/TbP3W1MNXA7R55thkkFkt6Y4.png",
  },
  floatingBadges: [
    {
      id: "badge-likes",
      label: "20K+",
      sublabel: "Likes",
      icon: "heart",
      color: "#FF3366",
      position: "top-left",
    },
    {
      id: "badge-reach",
      label: "2.2M",
      sublabel: "Reach",
      icon: "bar-chart",
      color: "#2E5EF0",
      position: "bottom-right",
    },
  ],
  heroTickerPills: [
    "+2.4M Views Generated",
    "3.2x Engagement Increase",
    "120+ Videos Produced",
    "85% Avg Retention",
    "+20K Followers Gained",
  ],
  hookHeading: "For businesses that need pipeline now, not eventually.",
  hookParagraph:
    "We turn audience attention into measurable demand through performance campaigns, OTT/TV placements, outdoor ads, and in-house UGC creative built to convert.",
  categoryPills: [
    {
      label: "Performance Marketing",
      borderColor: "rgb(216, 248, 157)",
      bgColor: "rgb(246, 253, 230)",
      textColor: "rgb(77, 123, 15)",
    },
    {
      label: "OTT & TV Ads",
      borderColor: "rgb(220, 213, 253)",
      bgColor: "rgb(244, 242, 254)",
      textColor: "rgb(134, 36, 255)",
    },
    {
      label: "Outdoor Advertising",
      borderColor: "rgb(254, 216, 170)",
      bgColor: "rgb(255, 247, 239)",
      textColor: "rgb(188, 60, 18)",
    },
    {
      label: "UGC",
      borderColor: "rgb(190, 218, 253)",
      bgColor: "rgb(238, 245, 254)",
      textColor: "rgb(25, 74, 210)",
    },
  ],
  deliverables: {
    headingPart1: "What We",
    headingHighlight: "Build",
    headingPart2: "for You",
    subtitle:
      "Full-funnel campaign creative, distribution, and conversion infrastructure built to turn attention into pipeline.",
    cards: [
      {
        title: "Monthly Content Calendar",
        description:
          "Pre-planned, ready-to-publish content schedules so you never miss a beat and high quality content",
        span: 2,
        sticker: "/images/services/demand-acceleration/stickers/calendar.png",
        hoverBgColor: "rgb(224, 248, 255)",
      },
      {
        title: "Community Engagement",
        description:
          "Real-time audience interaction to spark conversations and loyalty.",
        span: 1,
        sticker: "/images/services/demand-acceleration/stickers/community.png",
        hoverBgColor: "rgb(230, 255, 242)",
      },
      {
        title: "Content Strategy",
        description:
          "Structured planning built to drive consistent growth.",
        span: 1,
        sticker: "/images/services/demand-acceleration/stickers/strategy.png",
        hoverBgColor: "rgb(250, 240, 255)",
      },
      {
        title: "SEO Audit + Strategy",
        description: "Content audit + keyword roadmap to rank smarter",
        span: 1,
        sticker: "/images/services/demand-acceleration/stickers/seo.png",
        hoverBgColor: "rgb(255, 248, 240)",
      },
      {
        title: "Reels & Shorts",
        description:
          "Instagram Reels, YouTube Shorts, LinkedIn snippets built for virality",
        span: 1,
        sticker: "/images/services/demand-acceleration/stickers/reels.png",
        hoverBgColor: "rgb(227, 244, 255)",
      },
    ],
  },
  unlock: {
    headingPart1: "What this delivers",
    headingHighlight: "for your business",
    subtitle:
      "Focused paid and multi-channel campaigns that turn audience interest into qualified pipeline.",
    ctaText: "Let's connect",
    ctaHref: "/contact",
    items: [
      {
        id: "unlock-1",
        title: "Lower cost per qualified lead",
      },
      {
        id: "unlock-2",
        title: "Clear attribution across paid channels",
      },
      {
        id: "unlock-3",
        title: "Higher conversion rates on landing pages",
      },
      {
        id: "unlock-4",
        title: "Steady pipeline alongside organic content",
      },
      {
        id: "unlock-5",
        title: "Fast creative testing without wasted spend",
      },
      {
        id: "unlock-6",
        title: "Broader reach across OTT and outdoor placements",
      },
      {
        id: "unlock-7",
        title: "Higher return on ad spend",
      },
      {
        id: "unlock-8",
        title: "Closer feedback between sales and creative",
      },
    ],
  },
  stats: [
    { value: "98%", label: "Customer satisfaction" },
    { value: "10+", label: "years of industry experience" },
    { value: "140+", label: "Delivered projects" },
    { value: "73%", label: "Returning clients" },
  ],
  workflow: {
    headingHighlight: "How We Build",
    headingPart2: "Your Content",
    subtitle:
      "Our four-step process keeps you informed and involved at every stage, ensuring the final result meets your goals and resonates with your audience.",
    steps: [
      {
        number: "01",
        percentage: 25,
        title: "Discover & Plan",
        description:
          "Understand your goals, audience, and existing data to create a focused ad strategy.",
      },
      {
        number: "02",
        percentage: 50,
        title: "Build & Launch",
        description:
          "Craft platform-specific ad creatives and copy, set up tracking, and launch campaigns with precision.",
      },
      {
        number: "03",
        percentage: 75,
        title: "Monitor & Optimize",
        description:
          "Track performance daily, run A/B tests, and refine targeting and creatives to improve efficiency.",
      },
      {
        number: "04",
        percentage: 100,
        title: "Scale & Report",
        description:
          "Increase budgets strategically, expand winning campaigns, and share transparent, actionable reports.",
      },
    ],
  },
  caseStudies: {
    heading: "View Case Studies",
    ctaText: "See all case studies",
    ctaHref: "/case-studies",
    items: [
      {
        title: "Sasha Tan",
        description:
          "Overhauled LinkedIn positioning and CTA-led posts to convert reader attention into consulting inquiries.",
        metric: "370",
        metricLabel: "Inbound Lead Responses",
        image: "/images/case-studies/sasha-tan/hero.jpg",
        href: "/case-studies/sasha-tan",
      },
      {
        title: "YUBHA (Sovit Manjani)",
        description:
          "Paired CEO thought leadership with company-page proof to drive organic CMT inquiries.",
        metric: "200+",
        metricLabel: "Qualified Inbound Inquiries",
        image: "/images/case-studies/yubha/hero.png",
        href: "/case-studies/yubha",
      },
    ],
  },
  cta: {
    badge: "LET'S TALK",
    heading: "Ready to accelerate your inbound pipeline?",
    primaryBtn: {
      text: "Get Started",
      href: "/contact",
    },
    secondaryBtn: {
      text: "Let's make it happen",
      href: "/contact",
    },
  },
};
