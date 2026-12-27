export interface CatalogServiceItem {
  number: string;
  title: string;
  link: string;
  category: "Strategy" | "Digital" | "Creative" | "Growth";
  status: string;
  description: string;
  tags: string[];
  bestFor: string;
  image: string;
  color: string;
}

export const CATALOG_CATEGORIES = [
  "All",
  "Strategy",
  "Digital",
  "Creative",
  "Growth",
] as const;

export type CatalogCategory = (typeof CATALOG_CATEGORIES)[number];

export const CATALOG_SERVICES: CatalogServiceItem[] = [
  {
    number: "01",
    title: "Authority Building",
    link: "/services/authority-building",
    category: "Strategy",
    status: "Brand Strategy",
    description:
      "Build a strong personal brand that establishes credibility, creates influence and keeps you visible in your industry.",
    tags: [
      "Personal Branding",
      "PR & Media Outreach",
      "Thought Leadership",
      "Video Production",
    ],
    bestFor: "Founders, leaders and industry experts",
    image: "/images/services/catalog/authority-building.jpg",
    color: "#DDEBFA",
  },
  {
    number: "02",
    title: "Digital Presence",
    link: "/services/digital-presence",
    category: "Digital",
    status: "Digital Experience",
    description:
      "Create a powerful digital presence with websites that communicate your value, build trust and turn visitors into customers.",
    tags: ["Website Development", "SEO", "Website Copy", "UI/UX Design"],
    bestFor: "Brands looking to strengthen their online presence",
    image: "/images/services/catalog/digital-presence.jpg",
    color: "#E3E9FF",
  },
  {
    number: "03",
    title: "Content Engine",
    link: "/services/content-engine",
    category: "Creative",
    status: "Content Production",
    description:
      "Build a consistent content ecosystem that captures attention, communicates your story and keeps your audience engaged.",
    tags: [
      "Social Media Growth",
      "Video Production",
      "UGC",
      "SEO & Website Copy",
    ],
    bestFor: "Brands that want consistent content and visibility",
    image: "/images/services/catalog/content-engine.jpg",
    color: "#DDF2F0",
  },
  {
    number: "04",
    title: "Demand Acceleration",
    link: "/services/demand-acceleration",
    category: "Growth",
    status: "Performance Marketing",
    description:
      "Turn brand awareness into measurable business outcomes through strategic campaigns and performance-led marketing.",
    tags: [
      "Performance Marketing",
      "OTT & TV Ads",
      "Outdoor Advertising",
      "UGC",
    ],
    bestFor: "Businesses focused on leads and customer acquisition",
    image: "/images/services/catalog/demand-acceleration.jpg",
    color: "#F6E9DC",
  },
  {
    number: "05",
    title: "Employer Branding",
    link: "/services/employer-branding",
    category: "Strategy",
    status: "Brand Communication",
    description:
      "Build an employer identity that attracts the right talent, showcases your culture and makes people want to be part of your company.",
    tags: [
      "Personal Branding",
      "Video Production",
      "Social Media Growth",
      "PR & Media Outreach",
    ],
    bestFor: "Companies building their employer identity",
    image: "/images/services/catalog/employer-branding.jpg",
    color: "#E9E5FF",
  },
];
