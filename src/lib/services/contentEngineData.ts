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

export interface ContentEngineData {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  tickerVideos: string[];
  mockupVideo: string;
  mockupPoster: string;
  hookHeading: string;
  hookParagraph1: string;
  hookParagraph2: string;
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
}

export const contentEngineData: ContentEngineData = {
  slug: "content-engine",
  badge: "Solutions",
  title: "Content Engine",
  subtitle:
    "We turn scattered content into a system that consistently grows and converts.",
  tickerVideos: [
    "https://framerusercontent.com/assets/eeEUZGSEm2IWTc9JyQRuK6Opn1Q.mp4",
    "https://framerusercontent.com/assets/CW2rXTpckdmXlYF2VgrsIJixf4.mp4",
    "https://framerusercontent.com/assets/DgSg0dTQwvnRWWnLsMn4lMb72LM.mp4",
    "https://framerusercontent.com/assets/mFFsbdk22eeUnUm1gwInFnj2HA.mp4",
  ],
  mockupVideo:
    "https://framerusercontent.com/assets/eeEUZGSEm2IWTc9JyQRuK6Opn1Q.mp4",
  mockupPoster:
    "https://framerusercontent.com/images/GfGkADagM4KEibNcIiRUWlfrR0.jpg",
  hookHeading: "For teams that are posting consistently but seeing nothing compound.",
  hookParagraph1:
    "We turn scattered, one-off content into a system, a mix of organic social, produced video, and authentic in-house",
  hookParagraph2:
    "UGC that keeps working long after it's published, instead of disappearing after 48 hours.",
  categoryPills: [
    {
      label: "Social Media Growth",
      borderColor: "rgb(216, 248, 157)",
      bgColor: "rgb(246, 253, 230)",
      textColor: "rgb(77, 123, 15)",
    },
    {
      label: "Video Production",
      borderColor: "rgb(220, 213, 253)",
      bgColor: "rgb(244, 242, 254)",
      textColor: "rgb(134, 36, 255)",
    },
    {
      label: "UGC",
      borderColor: "rgb(254, 216, 170)",
      bgColor: "rgb(255, 247, 239)",
      textColor: "rgb(188, 60, 18)",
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
      "The editorial systems, creative formats, and production rhythms we build so your content compounds every week.",
    cards: [
      {
        title: "Monthly Content Calendar",
        description:
          "Pre-planned, ready-to-publish content schedules so you never miss a beat and high quality content",
        span: 2,
        sticker: "/images/services/stickers/calendar-sticker.png",
        hoverBgColor: "rgb(224, 248, 255)", // #E0F8FF (Light Cyan)
      },
      {
        title: "Community Engagement",
        description:
          "Real-time audience interaction to spark conversations and loyalty.",
        span: 1,
        sticker: "/images/services/stickers/chat-bubble-sticker.png",
        hoverBgColor: "rgb(230, 255, 242)", // #E6FFF2 (Light Mint Green)
      },
      {
        title: "Content Strategy",
        description:
          "Structured planning built to drive consistent growth.",
        span: 1,
        sticker: "/images/services/stickers/lightbulb-sticker.png",
        hoverBgColor: "rgb(250, 240, 255)", // #FAF0FF (Light Lavender)
      },
      {
        title: "SEO Audit + Strategy",
        description:
          "Content audit + keyword roadmap to rank smarter",
        span: 1,
        sticker: "/images/services/stickers/seo-sticker.png",
        hoverBgColor: "rgb(255, 248, 240)", // #FFF8F0 (Warm Peach)
      },
      {
        title: "Reels & Shorts",
        description:
          "Instagram Reels, YouTube Shorts, LinkedIn snippets built for virality",
        span: 1,
        sticker: "/images/services/stickers/clapperboard-sticker.png",
        hoverBgColor: "rgb(227, 244, 255)", // #E3F4FF (Soft Sky Blue)
      },
    ],
  },
  unlock: {
    headingPart1: "What it will",
    headingHighlight: "Deliver",
    subtitle:
      "A steady production workflow taking rough ideas to finished posts across your main channels.",
    ctaText: "Let's connect",
    ctaHref: "/contact",
    items: [
      { id: "u-1", title: "Weekly publishing without team bottlenecks" },
      { id: "u-2", title: "Clear messaging across written and video formats" },
      { id: "u-3", title: "Higher audience retention on short-form video" },
      { id: "u-4", title: "Reusable assets built for active campaigns" },
      { id: "u-5", title: "Fast turnaround from shoot to live post" },
      { id: "u-6", title: "Steady organic reach growth month over month" },
      { id: "u-7", title: "Clean performance tracking per channel" },
      { id: "u-8", title: "In-house quality without full-time hiring overhead" },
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
        title: "Creative Planning",
        description:
          "We lock the narrative, script, moodboards, and messaging to align with your brand identity.",
      },
      {
        number: "02",
        percentage: 50,
        title: "Shoot Execution",
        description:
          "Studios or on-location, we manage casting, props, crew, lighting, and direction, start to finish.",
      },
      {
        number: "03",
        percentage: 75,
        title: "Post Production",
        description:
          "Editing, color grading, motion graphics, voiceovers, and sound design for a polished final cut.",
      },
      {
        number: "04",
        percentage: 100,
        title: "Optimization & Delivery",
        description:
          "We deliver platform-ready formats and extras like thumbnails, teasers, and hooks designed to boost engagement.",
      },
    ],
  },
  caseStudies: {
    heading: "View Case Studies",
    ctaText: "See all case studies",
    ctaHref: "/case-studies",
    items: [
      {
        title: "Dhoomimal Art Gallery (DMG)",
        description:
          "Rebuilt @dhoomimalgallery as a structured digital exhibition channel on Instagram.",
        metric: "18x",
        metricLabel: "Engagement Growth (979,000+ Impressions)",
        image: "/images/case-studies/dhoomimal-art-gallery/hero.png",
        href: "/case-studies/dhoomimal-art-gallery",
      },
      {
        title: "Arjun Vaidya (V3 Ventures)",
        description:
          "Scaled average reactions per LinkedIn post from ~400 to ~1,300 over eight months.",
        metric: "~1,300",
        metricLabel: "Avg Reactions per Post by Month 8",
        image: "/images/case-studies/arjun-vaidya/hero.png",
        href: "/case-studies/arjun-vaidya",
      },
    ],
  },
};
