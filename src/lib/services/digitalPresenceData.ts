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
  image?: string;
}

export interface FeaturedCaseStudy {
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  image: string;
  href: string;
}

export interface ShowcaseCard {
  id: string;
  title: string;
  image: string;
  alt: string;
}

export interface DigitalPresenceData {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  galleryCards: ShowcaseCard[];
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

export const digitalPresenceData: DigitalPresenceData = {
  slug: "digital-presence",
  badge: "Solutions",
  title: "Digital Presence",
  subtitle:
    "A focused collection of Lorem ipsum is simply a dummy text of printing and typesetting",
  galleryCards: [
    {
      id: "card-1",
      title: "Handyman Service Platform",
      image: "/images/services/digital-presence/showcase_1.jpg",
      alt: "Website Design - Handyman",
    },
    {
      id: "card-2",
      title: "Business Consulting",
      image: "/images/services/digital-presence/showcase_2.jpg",
      alt: "Website Design - Consulting",
    },
    {
      id: "card-3",
      title: "Digital Marketing Agency",
      image: "/images/services/digital-presence/showcase_3.jpg",
      alt: "Website Design - Impact Agency",
    },
    {
      id: "card-4",
      title: "Tech Startup Platform",
      image: "/images/services/digital-presence/showcase_4.jpg",
      alt: "Website Design - Unicorn",
    },
  ],
  hookHeading:
    "For brands whose website undersells everything else they're great at.",
  hookParagraph:
    "We build a digital home that converts a stranger's first impression into trust within seconds, fast, credible, and built to rank. This is the foundation every other solution sends its traffic back to.",
  categoryPills: [
    {
      label: "Website Development",
      borderColor: "rgb(216, 248, 157)",
      bgColor: "rgb(246, 253, 230)",
      textColor: "rgb(77, 123, 15)",
    },
    {
      label: "SEO & Website Copy",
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
      "Our mission is to provide tailored solutions with a focus on transparency, dependability, and client satisfaction.",
    cards: [
      {
        title: "Monthly Content Calendar",
        description:
          "Pre-planned, ready-to-publish content schedules so you never miss a beat and high quality content",
        span: 2,
        sticker: "/images/services/digital-presence/stickers/calendar.png",
        hoverBgColor: "rgb(240, 249, 255)",
      },
      {
        title: "Community Engagement",
        description:
          "Real-time audience interaction to spark conversations and loyalty.",
        span: 1,
        sticker: "/images/services/digital-presence/stickers/community.png",
        hoverBgColor: "rgb(240, 249, 255)",
      },
      {
        title: "Content Strategy",
        description:
          "Structured planning built to drive consistent growth.",
        span: 1,
        sticker: "/images/services/digital-presence/stickers/strategy.png",
        hoverBgColor: "rgb(240, 249, 255)",
      },
      {
        title: "SEO Audit + Strategy",
        description: "Content audit + keyword roadmap to rank smarter",
        span: 1,
        sticker: "/images/services/digital-presence/stickers/seo.png",
        hoverBgColor: "rgb(240, 249, 255)",
      },
      {
        title: "Reels & Shorts",
        description:
          "Instagram Reels, YouTube Shorts, LinkedIn snippets built for virality",
        span: 1,
        sticker: "/images/services/digital-presence/stickers/reels.png",
        hoverBgColor: "rgb(240, 249, 255)",
      },
    ],
  },
  unlock: {
    headingPart1: "What it will",
    headingHighlight: "Unlock",
    subtitle:
      "An all-in-one solution—everything you need to bring your vision to life, from start to finish.",
    ctaText: "Let's connect",
    ctaHref: "/contact",
    items: [
      {
        id: "unlock-1",
        title: "Competitive edge in your category",
      },
      {
        id: "unlock-2",
        title: "Competitive advantage in your category",
      },
      {
        id: "unlock-3",
        title: "Faster go-to-market execution",
      },
      {
        id: "unlock-4",
        title: "Real-time performance insights",
      },
      {
        id: "unlock-5",
        title: "Lower cost per acquisition",
      },
      {
        id: "unlock-6",
        title: "Better quality leads",
      },
      {
        id: "unlock-7",
        title: "Stronger market presence",
      },
      {
        id: "unlock-8",
        title: "Higher ad ROI",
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
    headingPart2: "Your Website",
    subtitle:
      "Our four-step process keeps you informed and involved at every stage, ensuring the final result meets your goals and resonates with your audience.",
    steps: [
      {
        number: "01",
        percentage: 25,
        title: "Strategy & Planning",
        description:
          "We dig into your goals, audience, competitors, and search trends to map UX, structure, and content direction.",
      },
      {
        number: "02",
        percentage: 50,
        title: "Copy & Wireframes",
        description:
          "Writers craft persuasive, SEO-friendly copy. Designers translate that into intuitive, mobile-first wireframes.",
      },
      {
        number: "03",
        percentage: 75,
        title: "Build & Integrate",
        description:
          "We develop, configure, and QA the site, integrating analytics, forms, CMS, and essential automations.",
      },
      {
        number: "04",
        percentage: 100,
        title: "Launch & Optimise",
        description:
          "We ship fast. Then we refine with SEO audits, speed tests, and real-user feedback post-launch.",
      },
    ],
  },
  caseStudies: {
    heading: "View Case Studies",
    ctaText: "See all case studies",
    ctaHref: "/work",
    items: [
      {
        title: "Marrow & Co",
        description:
          "Reworked onboarding offers and lifecycle creative to lift lifetime value without touching acquisition budget.",
        metric: "3.1x",
        metricLabel: "Subscriber LTV",
        image: "/images/services/digital-presence/case_marrow.jpg",
        href: "/work",
      },
      {
        title: "Nordhaus",
        description:
          "Launched a net-new paid social program that hit profitable ROAS inside the first 60 days.",
        metric: "4.6x",
        metricLabel: "First-order ROAS",
        image: "/images/services/digital-presence/case_nordhaus.jpg",
        href: "/work",
      },
    ],
  },
  cta: {
    badge: "LET'S TALK",
    heading: "Lorem ippsum is simply dummy text of the printing",
    primaryBtn: {
      text: "Get Started",
      href: "/contact",
    },
    secondaryBtn: {
      text: "Watch Demo",
      href: "/contact",
    },
  },
};
