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
    link: "/services-main-page/authority-building",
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
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=85",
    color: "#DDEBFA",
  },
  {
    number: "02",
    title: "Digital Presence",
    link: "/services-main-page/digital-presence-2",
    category: "Digital",
    status: "Digital Experience",
    description:
      "Create a powerful digital presence with websites that communicate your value, build trust and turn visitors into customers.",
    tags: ["Website Development", "SEO", "Website Copy", "UI/UX Design"],
    bestFor: "Brands looking to strengthen their online presence",
    image:
      "https://images.unsplash.com/photo-1688733720228-4f7a18681c4f?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    color: "#E3E9FF",
  },
  {
    number: "03",
    title: "Content Engine",
    link: "/services-main-page/content-engine",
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
    image:
      "https://images.unsplash.com/photo-1612548403247-aa2873e9422d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    color: "#DDF2F0",
  },
  {
    number: "04",
    title: "Demand Acceleration",
    link: "/services-main-page/demand-acceleration",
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
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    color: "#F6E9DC",
  },
  {
    number: "05",
    title: "Employer Branding",
    link: "/services-main-page/employer-branding",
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
    image:
      "https://plus.unsplash.com/premium_photo-1689701711439-e54f039f8d97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    color: "#E9E5FF",
  },
];
