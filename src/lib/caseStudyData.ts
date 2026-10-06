export type CaseStudyCategory =
  | "All projects"
  | "AI"
  | "Business"
  | "One page"
  | "Portfolio"
  | "Online course";

export interface CaseStudyProject {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  category: CaseStudyCategory;
  categories: CaseStudyCategory[];
  image: string;
  link: string;
  client?: string;
  year?: string;
  highlight?: string;
  description?: string;
}

export const caseStudyCategories: CaseStudyCategory[] = [
  "All projects",
  "AI",
  "Business",
  "One page",
  "Portfolio",
  "Online course",
];

export const caseStudyProjects: CaseStudyProject[] = [
  {
    id: "brandora",
    title: "Brandora",
    slug: "brandora",
    tagline: "Brand Identity & Strategic Digital System",
    category: "Business",
    categories: ["Business", "Portfolio"],
    image:
      "https://framerusercontent.com/images/ktcimUvwboXOgQi2AvOrS6Bj760.jpg?width=1600&height=1200",
    link: "https://brandora.framer.website/",
    client: "Brandora Global",
    year: "2025",
    highlight: "+280% Brand Recall",
    description:
      "End-to-end category repositioning, modern visual identity, and high-converting marketing framework for an international brand consultancy.",
  },
  {
    id: "nivora",
    title: "Nivora",
    slug: "nivora",
    tagline: "Minimalist SaaS Web Experience",
    category: "One page",
    categories: ["One page", "Business"],
    image:
      "https://framerusercontent.com/images/vYf7Bp88A2oX0r0rBYroXDxsSI.jpg?width=1600&height=1200",
    link: "https://nivora.framer.website/",
    client: "Nivora Labs",
    year: "2025",
    highlight: "4.2x Conversion Lift",
    description:
      "Precision-crafted single-page conversion architecture featuring fluid micro-interactions and an optimized narrative funnel.",
  },
  {
    id: "codify",
    title: "Codify",
    slug: "codify",
    tagline: "Developer Intelligence & AI Workspaces",
    category: "AI",
    categories: ["AI", "Business"],
    image:
      "https://framerusercontent.com/images/nLiypGqmKBGtEZ2OY7irFQiP5U.png?width=2400&height=1800",
    link: "https://codify.framer.website/",
    client: "Codify AI",
    year: "2026",
    highlight: "180K+ Active Developers",
    description:
      "Modern developer marketing ecosystem and product-led growth platform designed for technical founders and engineering teams.",
  },
  {
    id: "neutra",
    title: "Neutra",
    slug: "neutra",
    tagline: "Architectural Studio & Living Portfolio",
    category: "Portfolio",
    categories: ["Portfolio", "Business"],
    image:
      "https://framerusercontent.com/images/HyuPygjhzSYcqtCkgqgwlcI.jpg?width=1600&height=1200",
    link: "https://neutra.framer.website/",
    client: "Neutra Architects",
    year: "2025",
    highlight: "Award Winner '25",
    description:
      "Editorial typography, immersive media showcase, and tactile spatial design portfolio capturing award-winning architectural works.",
  },
  {
    id: "snapkit",
    title: "Snapkit",
    slug: "snapkit",
    tagline: "Next-Gen UI Kit & Rapid Component System",
    category: "One page",
    categories: ["One page", "Portfolio"],
    image:
      "https://framerusercontent.com/images/hg1KCy1TvxmM2dGVwS3krViR44.png?width=3200&height=2400",
    link: "https://snapkit.framer.website/",
    client: "Snapkit Design",
    year: "2025",
    highlight: "50K+ Downloads",
    description:
      "A modular design system and digital toolkit designed for ultra-fast production speed, consistency, and scalable UI workflows.",
  },
  {
    id: "todofusion",
    title: "Todofusion",
    slug: "todofusion",
    tagline: "Unified Task & Project Operating System",
    category: "Business",
    categories: ["Business", "AI"],
    image:
      "https://framerusercontent.com/images/aqshn4kinOsmEgg1K88qujb0A5M.jpg?width=1600&height=1200",
    link: "https://todofusion.framer.website/",
    client: "Fusion Systems",
    year: "2025",
    highlight: "99.9% Uptime SLA",
    description:
      "Comprehensive web app experience transforming fragmented task lists into collaborative velocity and autonomous scheduling.",
  },
  {
    id: "grido",
    title: "Grido",
    slug: "grido",
    tagline: "Creative Agency Spatial Showreel",
    category: "Portfolio",
    categories: ["Portfolio", "One page"],
    image:
      "https://framerusercontent.com/images/rcdZYeqHhc1RzZqUSukZ7FjrPU.jpg?width=1600&height=1200",
    link: "https://grido.framer.website/",
    client: "Grido Interactive",
    year: "2025",
    highlight: "FWA of the Day",
    description:
      "Fluid grid interactions, experimental canvas mechanics, and bespoke visual curation built to showcase boundary-pushing creative work.",
  },
  {
    id: "trainly",
    title: "Trainly",
    slug: "trainly",
    tagline: "Next-Gen EdTech Cohort Platform",
    category: "Online course",
    categories: ["Online course", "Business"],
    image:
      "https://framerusercontent.com/images/yurOrV9HSGdEsnvLt9Ld1BkmOUE.jpg?width=1600&height=1200",
    link: "https://trainly.framer.website/",
    client: "Trainly EdTech",
    year: "2025",
    highlight: "85% Completion Rate",
    description:
      "High-retention learning portal, structured curriculum pathways, and gamified community engagement loops for high-ticket cohort education.",
  },
  {
    id: "landify",
    title: "Landify",
    slug: "landify",
    tagline: "High-Yield Landing Page Architecture",
    category: "One page",
    categories: ["One page", "Business"],
    image:
      "https://framerusercontent.com/images/gNE42N9R0qGc9OHBFrF4nlkU7Uc.jpg?width=1400&height=950",
    link: "https://landify.framer.website/",
    client: "Landify Tech",
    year: "2025",
    highlight: "+64% Lead Volume",
    description:
      "High-velocity marketing launchpads engineered for viral consumer apps and enterprise SaaS client acquisition campaigns.",
  },
  {
    id: "thinkbot",
    title: "Thinkbot",
    slug: "thinkbot",
    tagline: "Autonomous AI Research & Inference Agent",
    category: "AI",
    categories: ["AI", "One page"],
    image:
      "https://framerusercontent.com/images/32gcdV5ff2LXMOwN60H0XoW7o.png?width=1800&height=1350",
    link: "https://thinkbot.framer.ai/",
    client: "Thinkbot Intelligence",
    year: "2026",
    highlight: "Sub-50ms Latency",
    description:
      "Next-generation neural assistant interface designed for instant synthesis, analysis, and strategic reasoning at scale.",
  },
];
