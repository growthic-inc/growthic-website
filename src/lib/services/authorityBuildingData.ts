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

export interface FloatingCard {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  date: string;
  icon: string;
  position: "left" | "right";
}

export interface AuthorityBuildingData {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  heroImage: {
    src: string;
    alt: string;
  };
  floatingCards: FloatingCard[];
  hookHeading: string;
  hookHeadingHighlight: string;
  hookHeadingRest: string;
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
    headingPart2: string;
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

export const authorityBuildingData: AuthorityBuildingData = {
  slug: "authority-building",
  badge: "Solutions",
  title: "Authority Building",
  subtitle:
    "We turn your expertise into a recognizable name your industry trusts.",
  heroImage: {
    src: "/images/services/authority-building/hero_showcase.png",
    alt: "Mobail phone with hand",
  },
  floatingCards: [
    {
      id: "apple-sub",
      title: "Apple",
      subtitle: "Subscriptions",
      price: "$5.99",
      date: "20 Jan 2025",
      icon: "/images/services/authority-building/icon_apple.svg",
      position: "left",
    },
    {
      id: "spotify-sub",
      title: "Spotify",
      subtitle: "Subscriptions",
      price: "$8.99",
      date: "21 Jan 2025",
      icon: "/images/services/authority-building/icon_spotify.svg",
      position: "right",
    },
  ],
  hookHeading: "For leaders who've ",
  hookHeadingHighlight: "built something great but remain invisible",
  hookHeadingRest: " outside their own company.",
  hookParagraph:
    "We build you into the most recognized voice in your industry, through personal branding strategy, media placements, and long-form conversations that compound into trust. The goal isn't visibility for its own sake; it's visibility that makes people choose you before they even talk to your sales team.",
  categoryPills: [
    {
      label: "Personal Branding",
      borderColor: "rgb(216, 248, 157)",
      bgColor: "rgb(246, 253, 230)",
      textColor: "rgb(77, 123, 15)",
    },
    {
      label: "PR & Media Outreach",
      borderColor: "rgb(220, 213, 253)",
      bgColor: "rgb(244, 242, 254)",
      textColor: "rgb(134, 36, 255)",
    },
    {
      label: "Video Production",
      borderColor: "rgb(254, 216, 170)",
      bgColor: "rgb(255, 247, 239)",
      textColor: "rgb(188, 60, 18)",
    },
    {
      label: "Podcasting",
      borderColor: "rgb(191, 219, 254)",
      bgColor: "rgb(238, 245, 254)",
      textColor: "rgb(25, 74, 210)",
    },
  ],
  deliverables: {
    headingPart1: "",
    headingHighlight: "What We",
    headingPart2: "for You",
    subtitle:
      "Everything we ship to position founders and executives as the most trusted voice in their category.",
    cards: [
      {
        title: "Monthly Content Calendar",
        description:
          "Pre-planned, ready-to-publish content schedules so you never miss a beat and high quality content",
        span: 2,
        sticker: "/images/services/stickers/Retro Desk Calendar Sticker.png",
        hoverBgColor: "rgb(224, 248, 255)",
      },
      {
        title: "Community Engagement",
        description:
          "Real-time audience interaction to spark conversations and loyalty.",
        span: 1,
        sticker: "/images/services/stickers/Textured Blue Chat Bubble Sticker.png",
        hoverBgColor: "rgb(230, 255, 242)",
      },
      {
        title: "Content Strategy",
        description: "Structured planning built to drive consistent growth.",
        span: 1,
        sticker: "/images/services/stickers/Textured 3D Lightbulb Sticker.png",
        hoverBgColor: "rgb(250, 240, 255)",
      },
      {
        title: "SEO Audit + Strategy",
        description: "Content audit + keyword roadmap to rank smarter",
        span: 1,
        sticker: "/images/services/stickers/Glossy 3D SEO Magnifying Glass.png",
        hoverBgColor: "rgb(255, 248, 240)",
      },
      {
        title: "Reels & Shorts",
        description:
          "Instagram Reels, YouTube Shorts, LinkedIn snippets built for virality",
        span: 1,
        sticker: "/images/services/stickers/Glossy 3D Clapperboard Play Icon.png",
        hoverBgColor: "rgb(227, 244, 255)",
      },
    ],
  },
  unlock: {
    headingPart1: "What Authority",
    headingPart2: "Branding",
    headingHighlight: "Delivers",
    subtitle:
      "Clear positioning and consistent publishing that earn buyer trust before you ever get on a call.",
    ctaText: "Let's connect",
    ctaHref: "/contact",
    items: [
      { id: "1", title: "Inbound speaking and podcast invites" },
      { id: "2", title: "Warm investor and partner introductions" },
      { id: "3", title: "Higher credibility with enterprise buyers" },
      { id: "4", title: "Shorter sales cycles from warm leads" },
      { id: "5", title: "Consistent voice across LinkedIn and X" },
      { id: "6", title: "Third-party press coverage that lasts" },
      { id: "7", title: "Stronger inbound hiring pull" },
      { id: "8", title: "Long-term founder reputation" },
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
    headingPart2: "Your Authority Brand",
    subtitle:
      "Our four-step process keeps you informed and involved at every stage, ensuring the final result meets your goals and resonates with your audience.",
    steps: [
      {
        number: "01",
        percentage: 25,
        title: "Discovery & Alignment",
        description:
          "We learn your story, vision, and goals while gathering key assets like photos, videos, and competitor references to build authentic content.",
      },
      {
        number: "02",
        percentage: 50,
        title: "Strategy",
        description:
          "We define your positioning, select the right platforms, outline content pillars, and craft a monthly narrative roadmap.",
      },
      {
        number: "03",
        percentage: 75,
        title: "Creation & Publishing",
        description:
          "Our team produces platform-specific content, and manages publishing for a consistent online presence.",
      },
      {
        number: "04",
        percentage: 100,
        title: "Ongoing Optimization",
        description:
          "We track performance, refine messaging, and double down on what builds authority and engagement.",
      },
    ],
  },
  caseStudies: {
    heading: "View Case Studies",
    ctaText: "See all case studies",
    ctaHref: "/case-studies",
    items: [
      {
        title: "Ankur Aggarwal (Crystal Crop Protection)",
        description:
          "Turned three decades of offline agribusiness credibility into a structured LinkedIn leadership voice.",
        metric: "30x",
        metricLabel: "LinkedIn Follower Growth (1,880 to 55,968)",
        image: "/images/case-studies/ankur-aggarwal/hero.png",
        href: "/case-studies/ankur-aggarwal",
      },
      {
        title: "Arjun Vaidya (V3 Ventures)",
        description:
          "Built a bi-weekly story-mining and LinkedIn content system over eight months.",
        metric: "2.48M",
        metricLabel: "Decision Makers Reached",
        image: "/images/case-studies/arjun-vaidya/hero.png",
        href: "/case-studies/arjun-vaidya",
      },
    ],
  },
};
