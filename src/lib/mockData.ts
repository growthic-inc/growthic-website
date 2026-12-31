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
    avatar: "/images/testimonials/devang-jain.jpeg",
  },
  {
    id: "t-2",
    quote:
      "After a meeting with Growthic, they grasped our trading nuances and targeted the right audience. In just a month, our LinkedIn visibility rose by 90%, and business page engagements increased by over 50%.",
    author: "Sovit Manjani",
    role: "CEO",
    company: "YUBHA",
    avatar: "/images/testimonials/sovit-manjani.jpeg",
  },
  {
    id: "t-3",
    quote:
      "The growth hackers at Growthic know LinkedIn in and out. Their work helped me build real momentum on LinkedIn, and if you want to grow your profile there, Growthic is the place to go.",
    author: "Appurv Gupta",
    role: "Standup Comedian & Influencer",
    company: "Independent Creator",
    avatar: "/images/testimonials/appurv-gupta.jpeg",
  },
  {
    id: "t-4",
    quote:
      "Not only did they come up with content appropriate for our financial advisory business, their strategies for increasing engagement with decision-makers were phenomenal.",
    author: "Robert Brown",
    role: "BDM",
    company: "BlueBox Finance UK",
    avatar: "/images/testimonials/robert-brown.jpeg",
  },
  {
    id: "t-5",
    quote:
      "We have been using content services from Growthic for over two years now and we are very happy with the service. Creative, hardworking, and dependable with visible results.",
    author: "Anupam Roongta",
    role: "Investor Education & Trainer",
    company: "Ex PhonePe",
    avatar: "/images/testimonials/anupam-roongta.png",
  },
  {
    id: "t-6",
    quote:
      "Team Growthic can effectively convey the strongest of sentiment with the mildest of words and the greatest punch. Their enthusiasm is infectious.",
    author: "Anu Lall",
    role: "Founder",
    company: "YogaSmith",
    avatar: "/images/testimonials/anu-lall.jpg",
  },
  {
    id: "t-7",
    quote:
      "Growthic’s team is exceptional. Their advice is relevant, straightforward, and shows immediate results if you are looking to level up your presence on LinkedIn.",
    author: "Gauhar Junnarkar",
    role: "Principal Program Manager",
    company: "Microsoft",
    avatar: "/images/testimonials/gauhar-junnarkar.webp",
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
    content: `<h2>The handoff from hell</h2>
<p>Sarah spent three weeks perfecting the micro-interactions. Every animation curve, every state change, every pixel pushed to create the perfect user experience. She annotated everything, wrote detailed specs, and delivered a pristine Figma file. Two weeks later, she saw the implementation. It looked like her design&apos;s distant cousin who&apos;d been in a bar fight.</p>
<blockquote><p>&ldquo;That&apos;s not technically feasible,&rdquo; the developer explained. &ldquo;These animations would tank performance. This layout breaks on mobile. That component doesn&apos;t exist in our system.&rdquo;</p></blockquote>
<p>Sarah&apos;s story happens every week across product teams. The handoff gap sticks around despite better tools and tighter sprints because designers and engineers approach the same screen from completely different angles.</p>
<h3>The two cultures problem</h3>
<p>Designers and developers might work on the same products, but they inhabit different universes. Designers think in possibilities, developers in constraints. Designers optimize for delight, developers for performance. Designers see fluid experiences, developers see state machines. Neither perspective is wrong; both are essential. The tragedy occurs when they never truly merge.</p>
<p>This divide runs deeper than job functions. Design education emphasizes exploration, critique, and endless iteration. Engineering education rewards efficiency, precision, and definitive solutions. By the time they meet in the workplace, they&apos;re speaking different languages about different values using different tools.</p>
<h3>Why traditional handoffs fail</h3>
<p>The traditional workflow of designers designing and developers developing assumes a clean boundary that doesn&apos;t exist. Modern products are too complex for waterfall handoffs. Edge cases multiply exponentially. Platform differences compound. Performance requirements conflict with aesthetic goals. No specification document can capture every nuance.</p>
<p>Static mockups lie by omission. They show happy paths, not error states. They assume ideal content, not real-world messiness. They present desktop perfection while hiding mobile complexity. Developers fill these gaps with assumptions, usually wrong ones from a design perspective.</p>
<p>Even the best documentation falls short. Designers document what they think developers need. Developers need what designers never thought to document. The gap between intention and implementation widens with each assumption.</p>
<h3>The collaboration revolution</h3>
<p>Forward-thinking teams are abandoning handoffs for true collaboration. This isn&apos;t just &ldquo;developers in design reviews&rdquo; or &ldquo;designers learning to code.&rdquo; It&apos;s fundamental integration throughout the process.</p>
<p>At Stripe, designers and developers pair from project inception. They sketch together, prototype together, and solve problems together. There&apos;s no handoff because there&apos;s no separation. This approach initially feels inefficient because two people share the same problem, yet it eliminates the waste of misunderstanding and rework.</p>
<p>Linear takes this further with &ldquo;design engineering&rdquo; roles, hybrids who think like designers but implement like developers. They bridge the gap by being the gap. Their prototypes aren&apos;t throwaway explorations but production-ready foundations. They speak both languages fluently, translating between worlds.</p>
<h3>Tools that actually help</h3>
<p>The tools revolution promised to solve collaboration but often made it worse. Designers gained powerful tools that developers couldn&apos;t access. Developers built systems designers couldn&apos;t influence. More tools meant more silos.</p>
<p>The new generation of tools breaks these barriers. Figma&apos;s developer handoff features go beyond measurements to show actual code. Design tokens create shared languages for design decisions. Component libraries synchronize design and code. Still, tools alone don&apos;t bridge gaps; they just make bridging possible.</p>
<p>The most impactful tool isn&apos;t software; it&apos;s shared understanding. When designers understand technical constraints and developers understand design principles, collaboration becomes natural. This requires investment in cross-functional education, not just better handoff tools.</p>
<h3>The psychology of collaboration</h3>
<p>The deepest barriers aren&apos;t technical; they&apos;re psychological. Designers fear developers will compromise their vision. Developers fear designers will demand the impossible. Both fear being misunderstood, undervalued, or blamed when things go wrong.</p>
<p>Breaking these barriers requires vulnerability. Designers must admit when they don&apos;t understand technical constraints. Developers must acknowledge when they don&apos;t grasp design nuances. Both must embrace being beginners in each other&apos;s domains.</p>
<blockquote><p>&ldquo;The breakthrough came when we stopped trying to be right and started trying to understand. Once developers felt heard about technical constraints and designers felt respected about user needs, solutions emerged naturally.&rdquo;</p><footer>Alex Kim, Director of Product Design at SaaS Startup</footer></blockquote>
<p>Successful teams develop collaborative patterns that replace traditional handoffs. Design pairing sessions let designers and developers work simultaneously, one in Figma and one in code, solving the same problem together. Technical design reviews bring developers into early explorations to flag constraints before they become conflicts.</p>
<p>Prototype-driven development uses high-fidelity prototypes as specifications. Instead of static mockups, designers create interactive prototypes that demonstrate behavior. Developers implement against these living specs, reducing ambiguity.</p>
<p>Component co-creation involves designers and developers building design systems together. Each component gets designed and coded simultaneously, ensuring feasibility and fidelity. The result is components that are both beautiful and buildable.</p>`,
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
    content: `<p>Velocity without alignment breaks products. Here is how leading teams balance pacing with intentional craft. Moving quickly is an asset only when the destination is clear. When product teams move fast in the wrong direction, rework compounds and technical debt mounts.</p><p>Great teams slow down at the problem definition stage so they can accelerate during execution.</p>`,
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
    content: `<p>In an era of automated interface delivery, emotional resonance is the real differentiator. Explore how empathy-first design drives retention.</p><p>When interfaces feel tactile, respectful, and thoughtfully paced, users form an emotional bond with the software that utility alone cannot create.</p>`,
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
    content: `<p>Flat minimalism ran its course over the past decade. Custom typography, subtle depth, and tactile layouts are taking its place.</p><p>Depth, lighting, physical affordances, and custom typography are returning to web experiences as browsers handle real-time shaders and smooth motion with ease.</p>`,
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
    content: `<p>Brand equity takes years to earn, but an outdated visual identity can hold back your next stage of growth. Here are the signs it is time for a refresh.</p><p>When your product outgrows its early positioning, buyers notice the mismatch. Updating your identity brings your public presence in line with the company you are today.</p>`,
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
    content: `<p>Design subscriptions are replacing traditional agency retainers and unpredictable project contracts. Learn why high-growth startups are switching.</p><p>Predictable monthly spend, asynchronous Slack/Figma communication, and pause-at-any-time flexibility provide the leverage of an in-house design team without the hiring overhead.</p>`,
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
    content: `<p>Consistency across 100+ touchpoints requires more than a brand guidelines PDF. Discover how living design systems scale alongside your business.</p><p>A living design system bridges Figma components with production React code, ensuring brand coherence from marketing landing pages to product dashboards.</p>`,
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
      "<p>In 2026, buyers don&apos;t trust faceless corporate logos. They trust people. The highest-converting channels are no longer gated whitepapers or soulless LinkedIn company pages. They are founder-led narratives.</p><p>When founders share the messy middle, the architecture decisions, the product pivots, and the real lessons, audiences pay attention. Attention compounds into trust, and trust compounds into enterprise contracts.</p><h3>Three Rules for Modern Founder Branding</h3><ol><li>Never delegate your perspective.</li><li>Optimize for resonance over vanity reach.</li><li>Build systems, not one-off posts.</li></ol>",
    coverImage: "/images/blogs/blog-cover-wp-fallback.png",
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
      "<p>YouTube is not a video hosting platform; it is a satisfaction engine. The algorithm cares about two metrics above all else: Click-Through Rate (CTR) and Average Duration Viewed (ADV).</p><p>Your thumbnail makes a promise. The first 15 seconds must validate that promise without burying the viewer in logos or intro music. Dive straight into the core tension.</p><p><strong>Pattern Interrupts:</strong> Human attention spans reset every 4 to 7 seconds. Using subtle sound design, dynamic camera zooms, and on-screen graphical callouts keeps the visual flow stimulating and prevents drop-off.</p>",
    coverImage: "/images/blogs/blog-cover-extra-1.png",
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
      "<p>Most marketing teams burn out because they treat every single piece of content as a ground-up creative task. The secret of top growth agencies is content atomization.</p><p><strong>The Waterfall Method:</strong> Start with one long-form asset: a podcast, a technical teardown, or a live demo. Transcribe it, extract high-signal quotes, generate short-form video clips, and turn tactical lessons into carousels and threads. One input produces thirty high-leverage outputs.</p>",
    coverImage: "/images/blogs/blog-cover-extra-2.png",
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
    image: "/images/testimonials/avatar-1.jpg",
  },
  {
    name: "Marcus Sterling",
    role: "Head of Growth & Algorithms",
    bio: "Scaled multiple YouTube channels to 1M+ subscribers and engineered organic systems driving over $40M in ARR.",
    image: "/images/testimonials/avatar-2.jpg",
  },
  {
    name: "Sophia Zhang",
    role: "Lead Motion & Visual Systems",
    bio: "Specializes in 3D product visualization, interactive web design, and cinematic brand narratives.",
    image: "/images/testimonials/avatar-3.jpg",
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