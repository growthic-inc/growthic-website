export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  author: string;
  excerpt: string;
  category: string;
  coverImage: string;
  readTime: string;
}

const DEFAULT_HIGH_RES_COVER = "/images/blogs/blog-placeholder.jpg";

export const trendingPost: BlogPost = {
  id: "trending-1",
  slug: "how-designers-and-developers-can-actually-collaborate",
  title: "How designers and developers can actually collaborate.",
  date: "March 28, 2024",
  author: "Joseph Alexander",
  excerpt:
    "Discover proven strategies to bridge the designer-developer gap. Learn how top teams eliminate handoff friction and ship better products faster through true collaboration.",
  category: "Process",
  coverImage: "/images/blogs/how-designers-collaborate-hero.png",
  readTime: "6 min read",
};

export const recentPosts: BlogPost[] = [
  {
    id: "blog-1",
    slug: "why-faster-isnt-always-better",
    title: "Why faster isn't always better.",
    date: "March 2024",
    author: "Joseph Alexander",
    excerpt:
      "Speed is prized in modern innovation, but velocity without alignment breaks products. Here is how leading teams balance pacing with intentional craft.",
    category: "Process",
    coverImage: "/images/blogs/why-faster.jpg",
    readTime: "4 min read",
  },
  {
    id: "blog-2",
    slug: "designing-for-human-connection",
    title: "Designing for human connection.",
    date: "March 2024",
    author: "Sarah Jenkins",
    excerpt:
      "In an era of automated interface delivery, emotional resonance is the real differentiator. Explore how empathy-first design drives retention.",
    category: "Trends",
    coverImage: "/images/blogs/human-connection.jpg",
    readTime: "6 min read",
  },
  {
    id: "blog-3",
    slug: "beyond-minimalism-whats-next-in-web-design",
    title: "Beyond minimalism: what's next in web design.",
    date: "March 2024",
    author: "Douglas Miller",
    excerpt:
      "After a decade of flat minimalism, web design is evolving again. Discover the emergent trends in bespoke typography, spatial depth, and tactile UI.",
    category: "Trends",
    coverImage: "/images/blogs/beyond-minimalism.jpg",
    readTime: "5 min read",
  },
  {
    id: "blog-4",
    slug: "when-to-rebrand-signs-your-identity-is-holding-you-back",
    title: "When to rebrand: signs your identity is holding you back.",
    date: "March 2024",
    author: "Elena Rostova",
    excerpt:
      "Brand equity is hard-earned, but legacy visual systems can restrict new market opportunities. Here are the core indicators that it is time to evolve.",
    category: "Strategy",
    coverImage: "/images/blogs/when-to-rebrand.jpg",
    readTime: "7 min read",
  },
  {
    id: "blog-5",
    slug: "the-design-subscription-model-why-make-the-switch",
    title: "The design subscription model - why make the switch?",
    date: "March 2024",
    author: "Joseph Gautier",
    excerpt:
      "Design subscriptions are replacing traditional agency retainers and unpredictable project contracts. Learn why high-growth startups are switching.",
    category: "Strategy",
    coverImage: "/images/blogs/design-subscription.jpg",
    readTime: "4 min read",
  },
  {
    id: "blog-6",
    slug: "building-brands-that-scale",
    title: "Building brands that scale.",
    date: "March 2024",
    author: "Jason Warnecke",
    excerpt:
      "Consistency across 100+ touchpoints requires more than a brand guidelines PDF. Discover how living design systems scale alongside your business.",
    category: "Strategy",
    coverImage: "/images/blogs/building-brands.jpg",
    readTime: "6 min read",
  },
];

export const blogCategories = [
  "All",
  "Automation",
  "Strategy",
  "Best Practices",
  "Product",
];
