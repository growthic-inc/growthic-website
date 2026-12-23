import {
  NavItem,
  MetricItem,
  ServiceItem,
  CaseStudyItem,
  TestimonialItem,
  FaqItem,
  BlogPost,
  TeamMember,
  CultureValue,
  JobPosting,
} from "./types";
import { realCaseStudiesData } from "./caseStudiesRealData";

export const siteConfig = {
  name: "Growthic",
  title: "Growthic : End-to-End Growth Systems & Digital Experience",
  description:
    "We engineer growth systems, content architectures, and brand identities for high-growth tech companies and modern creators.",
  url: "https://growthic.com",
  address: "1201, Pearl Omaxe Tower, Netaji Subhash Place, Delhi - 110034",
};

export const navigationLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Team & Culture", href: "/team-and-culture" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

export const heroMetrics: MetricItem[] = [
  { value: "+140%", label: "CTR Growth" },
  { value: "10X", label: "Watch Time Growth" },
  { value: "100%", label: "Consistent Upload System" },
  { value: "50M+", label: "Organic Impressions" },
];

export const valuePillars = [
  "Shaping – Identity",
  "Refining Vision",
  "Building ©BRAND",
  "Inventing Growth Systems",
];

export const whyChooseUsData = [
  {
    number: "01",
    title: "Efficiency boost",
    description:
      "AI-powered automation systems designed to reduce repetitive work and improve operational speed across daily processes.",
    highlight: "3.5x Faster Workflows",
  },
  {
    number: "02",
    title: "Task automated",
    description:
      "Scalable AI workflows successfully managing millions of actions with consistent accuracy and real-time execution.",
    highlight: "99.8% Reliability",
  },
  {
    number: "03",
    title: "Faster scaling",
    description:
      "Flexible intelligent systems helping businesses expand faster without increasing manual workload or complexity.",
    highlight: "Zero Bottlenecks",
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: "service-1",
    number: "01",
    slug: "brand-strategy",
    title: "Brand & Strategy",
    tagline: "The blueprint for category dominance",
    description:
      "We manage your social platforms with strategic content, consistent branding, and audience-focused campaigns that drive growth.",
    iconName: "Compass",
    features: [
      "Audience Segmentation & Persona Architecture",
      "Tone of Voice & Narrative Positioning",
      "Competitive Moat Identification",
      "Omnichannel Distribution Roadmap",
    ],
  },
  {
    id: "service-2",
    number: "02",
    slug: "content-design",
    title: "Content & Design",
    tagline: "Visual storytelling that captivates",
    description:
      "We craft engaging visuals, videos, and stories that capture attention and turn viewers into loyal followers.",
    iconName: "Palette",
    features: [
      "High-Retention YouTube & Short-Form Video",
      "Design Systems & Social Templates",
      "Motion Graphics & 3D Visual Assets",
      "Editorial Calendars & Scriptwriting",
    ],
  },
  {
    id: "service-3",
    number: "03",
    slug: "personal-branding",
    title: "Personal Branding",
    tagline: "Turn leadership into inbound leverage",
    description:
      "We use targeted strategies and campaigns to increase reach, generate leads, and help your brand grow faster.",
    iconName: "UserCheck",
    features: [
      "Founder-Led Content Pipelines",
      "Executive Ghostwriting (LinkedIn & X)",
      "Podcast Guesting & Keynote Production",
      "Reputation & Inbound Engine Building",
    ],
  },
  {
    id: "service-4",
    number: "04",
    slug: "social-organic-growth",
    title: "Social & Organic Growth",
    tagline: "Predictable, algorithm-resistant reach",
    description:
      "Full-funnel organic syndication, engagement pods, community building, and viral acquisition loops that compound over time.",
    iconName: "TrendingUp",
    features: [
      "Algorithmic Trend Hijacking & Analytics",
      "Community Retention Architecture",
      "Newsletter & Lead Magnet Integration",
      "Live Performance Tracking Dashboards",
    ],
  },
];

export const caseStudiesData: CaseStudyItem[] = realCaseStudiesData;

export const testimonialsData: TestimonialItem[] = [
  {
    id: "t-1",
    quote:
      "I’m impressed by Growthic’s unique content creation approach. Their well-researched content resonates perfectly with my target audience, a distinction I haven’t seen in other organizations.",
    author: "Devang Jain",
    role: "Founding Team",
    company: "Favcy VB",
    avatar: "https://thegrowthic.com/wp-content/uploads/2025/08/1707986744417-120x120.jpeg",
  },
  {
    id: "t-2",
    quote:
      "After a meeting with Growthic, they grasped our trading nuances and targeted the right audience. In just a month, our LinkedIn visibility rose by 90%, and business page engagements increased by over 50%.",
    author: "Sovit Manjani",
    role: "CEO",
    company: "YUBHA",
    avatar: "https://thegrowthic.com/wp-content/uploads/2025/08/1679307473931-120x120.jpeg",
  },
  {
    id: "t-3",
    quote:
      "The growth hackers at Growthic know LinkedIn in and out. Their work helped me build real momentum on LinkedIn, and if you want to grow your profile there, Growthic is the place to go.",
    author: "Appurv Gupta",
    role: "Standup Comedian & Influencer",
    company: "Independent Creator",
    avatar: "https://thegrowthic.com/wp-content/uploads/2025/08/1709292965163-120x120.jpeg",
  },
  {
    id: "t-4",
    quote:
      "Not only did they come up with content appropriate for our financial advisory business, their strategies for increasing engagement with decision-makers were phenomenal.",
    author: "Robert Brown",
    role: "BDM",
    company: "BlueBox Finance UK",
    avatar: "https://thegrowthic.com/wp-content/uploads/2025/07/Robert-Brown-Testimonial-Growthic.jpeg",
  },
  {
    id: "t-5",
    quote:
      "We have been using content services from Growthic for over two years now and we are very happy with the service. Creative, hardworking, and dependable with visible results.",
    author: "Anupam Roongta",
    role: "Investor Education & Trainer",
    company: "Ex PhonePe",
    avatar: "https://thegrowthic.com/wp-content/uploads/2025/07/Anupam-Roongta-SEBI-Registered-Research-Analyst-120x120.png",
  },
  {
    id: "t-6",
    quote:
      "Team Growthic can effectively convey the strongest of sentiment with the mildest of words and the greatest punch. Their enthusiasm is infectious.",
    author: "Anu Lall",
    role: "Founder",
    company: "YogaSmith",
    avatar: "https://thegrowthic.com/wp-content/uploads/2025/07/41eldNldBL-120x120.jpg",
  },
  {
    id: "t-7",
    quote:
      "Growthic’s team is exceptional. Their advice is relevant, straightforward, and shows immediate results if you are looking to level up your presence on LinkedIn.",
    author: "Gauhar Junnarkar",
    role: "Principal Program Manager",
    company: "Microsoft",
    avatar: "https://thegrowthic.com/wp-content/uploads/2025/07/Gauhar-Testimonial-Growthic.webp",
  },
];

export const faqsData: FaqItem[] = [
  {
    question: "What does Growthic do?",
    answer:
      "Growthic unites brand storytelling, founder authority, content production, PR, web experiences, and performance distribution into one cohesive growth engine that turns attention into pipeline.",
  },
  {
    question: "How do your growth systems integrate with our current team?",
    answer:
      "We work as an embedded extension of your team, with dedicated strategists, writers, editors, and designers running weekly sprints alongside direct Slack or chat channels.",
  },
  {
    question: "What kind of results have you delivered for clients?",
    answer:
      "Across 200+ brands and leaders, our systems have driven over 150M+ organic reach, 2.2M+ followers added for founders and companies, and compounding inbound revenue impact.",
  },
  {
    question: "What industries do you cater to?",
    answer:
      "We partner with ambitious tech startups, B2B enterprises, venture funds, fintech and advisory leaders, consumer brands, and founder-led companies building category authority.",
  },
  {
    question: "Is our content and brand strategy kept confidential?",
    answer:
      "Yes. All executive interviews, pre-release announcements, brand playbooks, and campaign analytics are protected under strict NDAs and encrypted cloud workflows.",
  },
  {
    question: "Can we customize our engagement to our current stage?",
    answer:
      "Absolutely. Whether you need founder authority on LinkedIn, an end-to-end content and video engine, a conversion-ready website, or multi-channel demand acceleration, we scope specifically around your growth goals.",
  },
];

export const blogPostsData: BlogPost[] = [
  {
    id: "post-how-designers-collaborate",
    title: "How designers and developers can actually collaborate.",
    slug: "how-designers-and-developers-can-actually-collaborate",
    excerpt:
      "Discover proven strategies to bridge the designer-developer gap. Learn how top teams eliminate handoff friction and ship better products faster through true collaboration.",
    content: `## The handoff from hell

Sarah spent three weeks perfecting the micro-interactions. Every animation curve, every state change, every pixel pushed to create the perfect user experience. She annotated everything, wrote detailed specs, and delivered a pristine Figma file. Two weeks later, she saw the implementation. It looked like her design's distant cousin who'd been in a bar fight.

"That's not technically feasible," the developer explained. "These animations would tank performance. This layout breaks on mobile. That component doesn't exist in our system."

Sarah's story happens every week across product teams. The handoff gap sticks around despite better tools and tighter sprints because designers and engineers approach the same screen from completely different angles.

### The two cultures problem

Designers and developers might work on the same products, but they inhabit different universes. Designers think in possibilities, developers in constraints. Designers optimize for delight, developers for performance. Designers see fluid experiences, developers see state machines. Neither perspective is wrong - both are essential. The tragedy occurs when they never truly merge.

This divide runs deeper than job functions. Design education emphasizes exploration, critique, and endless iteration. Engineering education rewards efficiency, precision, and definitive solutions. By the time they meet in the workplace, they're speaking different languages about different values using different tools.

### Why traditional handoffs fail

The traditional workflow - designers design, developers develop - assumes a clean boundary that doesn't exist. Modern products are too complex for waterfall handoffs. Edge cases multiply exponentially. Platform differences compound. Performance requirements conflict with aesthetic goals. No specification document can capture every nuance.

Static mockups lie by omission. They show happy paths, not error states. They assume ideal content, not real-world messiness. They present desktop perfection while hiding mobile complexity. Developers fill these gaps with assumptions, usually wrong ones from a design perspective.

Even the best documentation falls short. Designers document what they think developers need. Developers need what designers never thought to document. The gap between intention and implementation widens with each assumption.

### The collaboration revolution

Forward-thinking teams are abandoning handoffs for true collaboration. This isn't just "developers in design reviews" or "designers learning to code." It's fundamental integration throughout the process.

At Stripe, designers and developers pair from project inception. They sketch together, prototype together, and solve problems together. There's no handoff because there's no separation. This approach initially feels inefficient - two people doing one job - but eliminates the waste of misunderstanding and rework.

Linear takes this further with "design engineering" roles - hybrids who think like designers but implement like developers. They bridge the gap by being the gap. Their prototypes aren't throwaway explorations but production-ready foundations. They speak both languages fluently, translating between worlds.

### Tools that actually help

The tools revolution promised to solve collaboration but often made it worse. Designers gained powerful tools that developers couldn't access. Developers built systems designers couldn't influence. More tools meant more silos.

The new generation of tools breaks these barriers. Figma's developer handoff features go beyond measurements to show actual code. Design tokens create shared languages for design decisions. Component libraries synchronize design and code. But tools alone don't bridge gaps - they just make bridging possible.

The most impactful tool isn't software - it's shared understanding. When designers understand technical constraints and developers understand design principles, collaboration becomes natural. This requires investment in cross-functional education, not just better handoff tools.

### The psychology of collaboration

The deepest barriers aren't technical - they're psychological. Designers fear developers will compromise their vision. Developers fear designers will demand the impossible. Both fear being misunderstood, undervalued, or blamed when things go wrong.

Breaking these barriers requires vulnerability. Designers must admit when they don't understand technical constraints. Developers must acknowledge when they don't grasp design nuances. Both must embrace being beginners in each other's domains.

> "The breakthrough came when we stopped trying to be right and started trying to understand. Once developers felt heard about technical constraints and designers felt respected about user needs, solutions emerged naturally."
> Alex Kim, Director of Product Design at SaaS Startup

Successful teams develop collaborative patterns that replace traditional handoffs. Design pairing sessions where designers and developers work simultaneously - designer in Figma, developer in code, both solving the same problem. Technical design reviews where developers join early design explorations, flagging constraints before they become conflicts.

Prototype-driven development uses high-fidelity prototypes as specifications. Instead of static mockups, designers create interactive prototypes that demonstrate behavior. Developers implement against these living specs, reducing ambiguity.

Component co-creation involves designers and developers building design systems together. Each component gets designed and coded simultaneously, ensuring feasibility and fidelity. The result: components that are both beautiful and buildable.`,
    coverImage: "/images/blogs/how-designers-collaborate-hero.png",
    author: "Joseph Alexander",
    date: "March 28, 2024",
    readTime: "6 min read",
    category: "Process",
  },
  {
    id: "post-why-faster",
    title: "Why faster isn't always better.",
    slug: "why-faster-isnt-always-better",
    excerpt:
      "Speed is prized in modern innovation, but velocity without alignment breaks products. Here is how leading teams balance pacing with intentional craft.",
    content: `Velocity without alignment breaks products. Here is how leading teams balance pacing with intentional craft. Moving quickly is an asset only when the destination is clear. When product teams move fast in the wrong direction, rework compounds and technical debt mounts.\n\nGreat teams slow down at the problem definition stage so they can accelerate during execution.`,
    coverImage: "/images/blogs/why-faster.jpg",
    author: "Joseph Alexander",
    date: "March 2024",
    readTime: "4 min read",
    category: "Process",
  },
  {
    id: "post-human-connection",
    title: "Designing for human connection.",
    slug: "designing-for-human-connection",
    excerpt:
      "In an era of automated interface delivery, emotional resonance is the real differentiator. Explore how empathy-first design drives retention.",
    content: `In an era of automated interface delivery, emotional resonance is the real differentiator. Explore how empathy-first design drives retention.\n\nWhen interfaces feel tactile, respectful, and thoughtfully paced, users form an emotional bond with the software that utility alone cannot create.`,
    coverImage: "/images/blogs/human-connection.jpg",
    author: "Sarah Jenkins",
    date: "March 2024",
    readTime: "6 min read",
    category: "Trends",
  },
  {
    id: "post-beyond-minimalism",
    title: "Beyond minimalism: what's next in web design.",
    slug: "beyond-minimalism-whats-next-in-web-design",
    excerpt:
      "Flat minimalism ran its course over the past decade. Custom typography, subtle depth, and tactile layouts are taking its place.",
    content: `Flat minimalism ran its course over the past decade. Custom typography, subtle depth, and tactile layouts are taking its place.\n\nDepth, lighting, physical affordances, and custom typography are returning to web experiences as browsers handle real-time shaders and smooth motion with ease.`,
    coverImage: "/images/blogs/beyond-minimalism.jpg",
    author: "Douglas Miller",
    date: "March 2024",
    readTime: "5 min read",
    category: "Trends",
  },
  {
    id: "post-when-to-rebrand",
    title: "When to rebrand: signs your identity is holding you back.",
    slug: "when-to-rebrand-signs-your-identity-is-holding-you-back",
    excerpt:
      "Brand equity takes years to earn, but an outdated visual identity can hold back your next stage of growth. Here are the signs it is time for a refresh.",
    content: `Brand equity takes years to earn, but an outdated visual identity can hold back your next stage of growth. Here are the signs it is time for a refresh.\n\nWhen your product outgrows its early positioning, buyers notice the mismatch. Updating your identity brings your public presence in line with the company you are today.`,
    coverImage: "/images/blogs/when-to-rebrand.jpg",
    author: "Elena Rostova",
    date: "March 2024",
    readTime: "7 min read",
    category: "Strategy",
  },
  {
    id: "post-design-subscription",
    title: "The design subscription model - why make the switch?",
    slug: "the-design-subscription-model-why-make-the-switch",
    excerpt:
      "Design subscriptions are replacing traditional agency retainers and unpredictable project contracts. Learn why high-growth startups are switching.",
    content: `Design subscriptions are replacing traditional agency retainers and unpredictable project contracts. Learn why high-growth startups are switching.\n\nPredictable monthly spend, asynchronous Slack/Figma communication, and pause-at-any-time flexibility provide the leverage of an in-house design team without the hiring overhead.`,
    coverImage: "/images/blogs/design-subscription.jpg",
    author: "Joseph Gautier",
    date: "March 2024",
    readTime: "4 min read",
    category: "Strategy",
  },
  {
    id: "post-building-brands",
    title: "Building brands that scale.",
    slug: "building-brands-that-scale",
    excerpt:
      "Consistency across 100+ touchpoints requires more than a brand guidelines PDF. Discover how living design systems scale alongside your business.",
    content: `Consistency across 100+ touchpoints requires more than a brand guidelines PDF. Discover how living design systems scale alongside your business.\n\nA living design system bridges Figma components with production React code, ensuring brand coherence from marketing landing pages to product dashboards.`,
    coverImage: "/images/blogs/building-brands.jpg",
    author: "Jason Warnecke",
    date: "March 2024",
    readTime: "6 min read",
    category: "Strategy",
  },
  {
    id: "post-1",
    title: "The Death of Generic B2B Marketing: Why Founder-Led Content Wins",
    slug: "death-of-generic-b2b-marketing",
    excerpt:
      "Why corporate jargon is failing and how leading tech executives are using transparent personal branding to drive 10x more inbound pipeline.",
    content:
      "In 2026, buyers don't trust faceless corporate logos. They trust people. The highest-converting channels are no longer gated whitepapers or soulless LinkedIn company pages - they are founder-led narratives.\n\nWhen founders share the messy middle - the architecture decisions, the product pivots, and the real lessons - audiences pay attention. Attention compounds into trust, and trust compounds into enterprise contracts.\n\nThree Rules for Modern Founder Branding:\n1. Never delegate your perspective\n2. Optimize for resonance over vanity reach\n3. Build systems, not one-off posts.",
    coverImage: "https://framerusercontent.com/images/l3Izv6WZLn9zodZjq0rIFfkkZA.png?width=1264&height=679",
    author: "Yugansh C.",
    date: "Sep 20, 2026",
    readTime: "5 min read",
    category: "Strategy",
  },
  {
    id: "post-2",
    title: "Cracking the YouTube Algorithm: Retention Architecture in 2026",
    slug: "cracking-youtube-algorithm-retention",
    excerpt:
      "An inside look into how our production studio engineers hooks, pacing, and visual pattern interrupts that maintain 65%+ average percentage viewed.",
    content:
      "YouTube is not a video hosting platform; it is a satisfaction engine. The algorithm cares about two metrics above all else: Click-Through Rate (CTR) and Average Duration Viewed (ADV).\n\nYour thumbnail makes a promise. The first 15 seconds must validate that promise without burying the viewer in logos or intro music. Dive straight into the core tension.\n\nPattern Interrupts: Human attention spans reset every 4 to 7 seconds. Using subtle sound design, dynamic camera zooms, and on-screen graphical callouts keeps the visual flow stimulating and prevents drop-off.",
    coverImage: "https://framerusercontent.com/images/FPw6RLkNIufGSHAl0mHWDmHkg.png?width=1264&height=679",
    author: "Creative Team",
    date: "Sep 15, 2026",
    readTime: "7 min read",
    category: "Video Growth",
  },
  {
    id: "post-3",
    title: "Building Organic Growth Systems That Compound Without You",
    slug: "building-organic-growth-systems",
    excerpt:
      "How to build automated content syndication workflows that turn a single cornerstone asset into 30 pieces of contextualized micro-content.",
    content:
      "Most marketing teams burn out because they treat every single piece of content as a ground-up creative task. The secret of top growth agencies is content atomization.\n\nThe Waterfall Method: Start with one long-form asset: a podcast, a technical teardown, or a live demo. Transcribe it, extract high-signal quotes, generate short-form video clips, and turn tactical lessons into carousels and threads. One input produces thirty high-leverage outputs.",
    coverImage: "https://framerusercontent.com/images/cI1qWOyaYaQqH9R3P41ahyWJwo.png?width=1264&height=679",
    author: "Strategy Ops",
    date: "Sep 08, 2026",
    readTime: "6 min read",
    category: "Systems",
  },
];

export const cultureValuesData: CultureValue[] = [
  {
    title: "Craft Over Speed",
    description:
      "We move fast, but never at the expense of visual elegance, typographic precision, and structural integrity. Every pixel has a purpose.",
    icon: "Sparkles",
  },
  {
    title: "Radical Candor",
    description:
      "Great work requires honest feedback. We communicate transparently, debate constructively, and prioritize the best ideas above all egos.",
    icon: "MessageSquare",
  },
  {
    title: "Obsession with Outcomes",
    description:
      "Beautiful design that doesn\x27t convert or engage is decoration. We hold our creative work accountable to measurable growth metrics.",
    icon: "Target",
  },
  {
    title: "Relentless Curiosity",
    description:
      "We experiment with the bleeding edge of AI tools, motion physics, and algorithm shifts so our clients stay two steps ahead.",
    icon: "Cpu",
  },
];

export const teamMembersData: TeamMember[] = [
  {
    name: "Alex Vane",
    role: "Founding Partner & Creative Director",
    bio: "Ex-agency design director with 10+ years crafting visual systems for Silicon Valley unicorns.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Marcus Sterling",
    role: "Head of Growth & Algorithms",
    bio: "Scaled multiple YouTube channels to 1M+ subscribers and engineered organic systems driving over $40M in ARR.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Sophia Zhang",
    role: "Lead Motion & Visual Systems",
    bio: "Specializes in 3D product visualization, interactive web design, and cinematic brand narratives.",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
  },
];

export const mockJobPostings: JobPosting[] = [
  {
    id: "mid-ui-ux-designer",
    title: "Mid Level UI/UX Designer",
    category: "Designer",
    experience: "1 - 3 Years",
    badges: ["Verified", "Hybrid Flexible"],
    link: "#",
  },
  {
    id: "digital-marketing-specialist",
    title: "Digital Marketing Specialist",
    category: "Marketing",
    experience: "1 - 3 Years",
    badges: ["High Salary", "Full Time"],
    link: "#",
  },
  {
    id: "junior-hr-executive",
    title: "Junior HR Executive",
    category: "Human Resources",
    experience: "1 - 2 Years",
    badges: ["New Listed", "On Site"],
    link: "#",
  },
  {
    id: "customer-support-associate",
    title: "Customer Support Associate",
    category: "Customer Support",
    experience: "2 - 3 Years",
    badges: ["Urgent Hiring", "Remote"],
    link: "#",
  },
  {
    id: "business-development-manager",
    title: "Business Development Manager",
    category: "Sales",
    experience: "2 - 4 Years",
    badges: ["Hot Position", "Hybrid"],
    link: "#",
  },
  {
    id: "content-writer-editor",
    title: "Content Writer & Editor",
    category: "Content",
    experience: "2 - 4 Years",
    badges: ["New Listed", "Part Time"],
    link: "#",
  },
];