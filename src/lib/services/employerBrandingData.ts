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

export interface EmployerBrandingData {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  heroVideos: {
    video: string;
    poster: string;
    rotation?: number;
  }[];
  floatingBadges: {
    text: string;
    icon: "heart" | "globe";
    rotation: number;
  }[];
  heroTicker: string[];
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

export const employerBrandingData: EmployerBrandingData = {
  slug: "employer-branding",
  badge: "Solutions",
  title: "Employer Branding",
  subtitle:
    "We make your company the place top talent wants to work at.",
  heroVideos: [
    {
      video:
        "https://framerusercontent.com/assets/DEIyNSvDkCTycSrALdypW3goY.mp4",
      poster: "/images/services/employer-branding/hero-phone-center.png",
      rotation: 0,
    },
    {
      video:
        "https://framerusercontent.com/assets/H5yiV4AyPXX4u300SVSYtSQ2HOo.mp4",
      poster: "/images/services/employer-branding/hero-phone-right.png",
      rotation: 10,
    },
    {
      video: "",
      poster: "/images/services/employer-branding/hero-phone-left.png",
      rotation: -8,
    },
  ],
  floatingBadges: [
    { text: "20K+ Likes", icon: "heart", rotation: 7 },
    { text: "2.2M Reach", icon: "globe", rotation: -10 },
  ],
  heroTicker: [
    "+2.4M Views Generated",
    "3.2x Engagement Increase",
    "120+ Videos Produced",
    "85% Avg Retention",
    "+20K Followers Gained",
  ],
  hookHeading: "For companies competing for strong talent as much as customers.",
  hookParagraph1:
    "We make your company a place top talent actively wants to join, using the same personal branding, video,",
  hookParagraph2:
    "and PR playbook that builds customer trust, pointed instead at the people you're hiring.",
  categoryPills: [
    {
      label: "Personal Branding",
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
      label: "Social Media Growth",
      borderColor: "rgb(254, 216, 170)",
      bgColor: "rgb(255, 247, 239)",
      textColor: "rgb(188, 60, 18)",
    },
    {
      label: "PR & Media Outreach",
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
      "Founder stories, culture proof, and distribution assets designed to attract high-agency builders before you pitch.",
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
    headingPart1: "What this",
    headingHighlight: "delivers",
    headingPart2: "for your business",
    subtitle:
      "Real stories from inside your team that make strong candidates want to apply before you pitch.",
    ctaText: "Let's connect",
    ctaHref: "/contact",
    items: [
      { id: "u-1", title: "Higher quality inbound applicants" },
      { id: "u-2", title: "Lower recruiting and agency spend" },
      { id: "u-3", title: "Clear picture of team culture before interviews" },
      { id: "u-4", title: "Stronger employee advocacy on social" },
      { id: "u-5", title: "Better offer acceptance rates" },
      { id: "u-6", title: "Credibility for campus and lateral hiring" },
      { id: "u-7", title: "Visible founder and team leadership" },
      { id: "u-8", title: "Steady pipeline of passive candidates" },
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
        title: "Discovery & Messaging",
        description:
          "Understand your brand, key narratives, and goals to craft the right PR positioning.",
      },
      {
        number: "02",
        percentage: 50,
        title: "Curated Media Targeting",
        description:
          "We build and prioritize a list of journalists, publications, and digital platforms that matter to your industry and audience.",
        image:
          "https://framerusercontent.com/images/D8h98KOCGKp13nuqhuv2w27gLg.png",
      },
      {
        number: "03",
        percentage: 75,
        title: "Outreach & Placement",
        description:
          "We pitch your story to the right media, secure article placements, press mentions, and backlinks.",
      },
      {
        number: "04",
        percentage: 100,
        title: "Tracking & Insights",
        description:
          "We monitor published coverage, analyze reach and sentiment, and share actionable insights for strengthening future PR efforts.",
      },
    ],
  },
  caseStudies: {
    heading: "View Case Studies",
    ctaText: "See all case studies",
    ctaHref: "/case-study",
    items: [
      {
        title: "Marrow & Co",
        description:
          "Reworked onboarding offers and lifecycle creative to lift lifetime value without touching acquisition budget.",
        metric: "3.1x",
        metricLabel: "Subscriber LTV",
        image:
          "https://framerusercontent.com/images/dRsex27Uk5BDOBx5Gy04GNK83D4.jpg?width=500&height=400",
        href: "/case-study",
      },
      {
        title: "Nordhaus",
        description:
          "Launched a net-new paid social program that hit profitable ROAS inside the first 60 days.",
        metric: "4.6x",
        metricLabel: "First-order ROAS",
        image:
          "https://framerusercontent.com/images/W4kTnPpSGGVMtvzW4tm44FnVUAA.jpg?width=500&height=400",
        href: "/case-study",
      },
    ],
  },
};
