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

export const siteConfig = {
  name: "Growthic",
  title: "Growthic : End-to-End Growth Systems & Digital Experience",
  description:
    "We engineer growth systems, content architectures, and brand identities for high-growth tech companies and modern creators.",
  url: "https://growthic.com",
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

export const caseStudiesData: CaseStudyItem[] = [
  {
    id: "ankur-aggarwal",
    slug: "ankur-aggarwal",
    title: "Ankur Aggarwal : Crystal Crop Protection",
    headline: "From Limited Presence to Industry Authority",
    subtitle: "How Growthic helped Ankur Aggarwal, MD of Crystal Crop Protection, build a consistent voice on LinkedIn.",
    category: "Authority Building",
    categories: ["Authority Building", "Business", "Portfolio"],
    image: "https://framerusercontent.com/images/FPw6RLkNIufGSHAl0mHWDmHkg.png?width=1264&height=679",
    metrics: "30x",
    heroMetricLabel: "Total Follower Growth (1,880 → 55,968)",
    clientName: "Ankur Aggarwal",
    clientRole: "Managing Director",
    clientCompany: "Crystal Crop Protection",
    clientAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    legacyStats: [
      { value: "30+ Year", label: "Legacy" },
      { value: "₹3,000+ Cr", label: "Portfolio Worth" },
      { value: "70+", label: "Brands Across Segments" },
    ],
    quote: "A credible industry leader with strong offline authority, now building a powerful digital legacy.",
    challengeTitle: "Credibility vs. Visibility Gap",
    challenge: "Despite being a senior leader in agribusiness, his LinkedIn profile did not reflect his experience or perspective. The profile had 1,880 followers, with no consistent content or clear direction. As a result, he remained largely undiscovered by talent, peers, and industry stakeholders.",
    challengeStats: [
      { value: "1,880", label: "Starting Followers" },
      { value: "Irregular", label: "Content Cadence" },
      { value: "Minimal", label: "Employer Branding" },
    ],
    objectiveTitle: "Positioning as Agribusiness Thought Leader",
    objectiveText: "The objective was to position Ankur Aggarwal as a thought leader in the Indian agribusiness industry.",
    objectiveBullets: [
      "Attract the right talent to Crystal Crop Protection.",
      "Strengthen credibility with investors and partners.",
      "Give the company a visible human face online.",
    ],
    approachPillars: [
      {
        number: "01",
        title: "Profile Optimisation",
        description: "We rebuilt Ankur's LinkedIn profile to reflect his leadership positioning. The headline, about section, and experience were rewritten to create a clear narrative.",
      },
      {
        number: "02",
        title: "Consistent Content Cadence",
        description: "We introduced a fixed content rhythm of around 8 posts per month, building familiarity and ensuring active feed visibility.",
      },
      {
        number: "03",
        title: "Defined Content Buckets",
        description: "Created four core content pillars: Industry Insights, Entrepreneurship, Personal Reflections, and Topical Content to bring structure and avoid random posting.",
      },
      {
        number: "04",
        title: "Built a Distinct Content Format",
        description: "Introduced a recurring format called 'Thought Diary' - short reflection-based posts combining personal experiences with business insights.",
      },
    ],
    postScreenshots: [
      {
        title: "Entrepreneurship & Team Review",
        bucket: "Entrepreneurship",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80",
        metric: "66,403 Impressions",
        impressions: "66,403",
        comments: "96 comments",
        reposts: "4 reposts",
      },
      {
        title: "Topical: Raised by Three Incredible Women",
        bucket: "Topical Content",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
        metric: "40,268 Impressions",
        impressions: "40,268",
        comments: "58 comments",
      },
      {
        title: "Personal Reflections: Father's Life Story",
        bucket: "Personal Reflections",
        image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
        metric: "31,632 Impressions",
        impressions: "31,632",
        comments: "120 comments",
      },
      {
        title: "Industry Insights: Agriculture Goldmine",
        bucket: "Industry Insights",
        image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=800&q=80",
        metric: "40,521 Impressions",
        impressions: "40,521",
        comments: "45 comments",
      },
    ],
    resultsStats: [
      { value: "30x", label: "Total Follower Growth", subtext: "1,880 → 55,968 Followers" },
      { value: "2.31M", label: "Total Impressions", subtext: "Compounding reach across India" },
      { value: "2.6L", label: "Members Reached", subtext: "Verified decision makers & peers" },
      { value: "+739%", label: "Increase in Engagement", subtext: "Active likes, comments & shares" },
      { value: "Top 1%", label: "Industry SSI Score", subtext: "Recognised thought leader benchmark" },
      { value: "61K", label: "Total Engagements", subtext: "Direct peer interactions" },
    ],
    chartTitle: "Follower & Audience Discovery Trajectory",
    chartSubtitle: "Cumulative impression velocity following content cadence restructuring",
    chartData: [
      { month: "Month 1", value: 1880, label: "Baseline 1,880" },
      { month: "Month 2", value: 4500 },
      { month: "Month 3", value: 9200 },
      { month: "Month 4", value: 18400, label: "Content Cadence Lock" },
      { month: "Month 5", value: 29000 },
      { month: "Month 6", value: 41500 },
      { month: "Month 7", value: 50200 },
      { month: "Month 8", value: 55968, label: "30x Inflection" },
    ],
    transformationSteps: [
      {
        step: "01",
        title: "Increase in Inbound Visibility",
        description: "Ankur's consistent presence made it easier for the right partners, media, and talent to find him and follow his work.",
      },
      {
        step: "02",
        title: "Stronger Employer Branding",
        description: "Crystal's profile as an employer grew as more people saw the kind of forward-thinking leader running the company.",
      },
      {
        step: "03",
        title: "Recognised Industry Authority",
        description: "Ankur became a prominent reference name when business publications talk about Indian agribusiness innovation.",
      },
      {
        step: "04",
        title: "Inbound Speaking & Podcast Opportunities",
        description: "National event organizers and leading agricultural summit hosts began reaching out directly for keynote invites.",
      },
      {
        step: "05",
        title: "Crystal Becomes a Talent Magnet",
        description: "As leadership presence scaled, inbound applications from premier management and technical talent surged.",
      },
    ],
    socialComments: [
      {
        author: "Vishal Miraje",
        role: "Marketing Agronomist Development Planning Strategy",
        comment: "Top management spending Time with Field Teams always strengthens the bonding... That's always you do Sir!!",
      },
      {
        author: "R.K. Goyal",
        role: "Managing Director, APAC Region",
        comment: "Wow! That's great dear Ankur jee. Next year hopefully we will also be part of this team of Young Tigers.",
      },
      {
        author: "Rishi Vasanthakumar",
        role: "Director, Syfero Synergetics",
        comment: "Indeed Ankur Aggarwal. Organisations that succeed with AI are those that choose where it matters most and commit fully.",
      },
      {
        author: "Amit Singh",
        role: "Agri Business Professional, ISB",
        comment: "The low attrition rate is a powerful sign that your coaching model is succeeding. My sincere congratulations to the Crystal leadership team.",
      },
      {
        author: "Manish Prajapati",
        role: "Supply Chain Leader | Procurement",
        comment: "Truly commendable initiative! In an industry where employee AI training is rare, arranging such a session shows forward-thinking leadership.",
      },
    ],
    bgColor: "#0c287a",
    link: "/case-studies/ankur-aggarwal",
  },
  {
    id: "arjun-vaidya",
    slug: "arjun-vaidya",
    title: "Arjun Vaidya : V3 Ventures / Dr. Vaidya's",
    headline: "From Stagnant Audience to 2.48M Decision Makers Reached",
    subtitle: "How Growthic helped Arjun Vaidya, Co-Founder @ V3 Ventures, build a high-impact content engine on LinkedIn.",
    category: "Content Engine",
    categories: ["Content Engine", "Business", "AI"],
    image: "https://framerusercontent.com/images/ktcimUvwboXOgQi2AvOrS6Bj760.jpg?width=1600&height=1200",
    metrics: "2.48M",
    heroMetricLabel: "Decision Makers Reached (49K People Engaged)",
    clientName: "Arjun Vaidya",
    clientRole: "Co-Founder, V3 Ventures | Founder, Dr. Vaidya's (Acquired)",
    clientCompany: "V3 Ventures",
    clientAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    legacyStats: [
      { value: "2M+", label: "Customers Scaled" },
      { value: "80+", label: "Products Launched" },
      { value: "Forbes 30U30", label: "Healthcare & Science" },
    ],
    quote: "The potential was always there. What was missing was the system to bring it out.",
    challengeTitle: "The Strategy Gap",
    challenge: "Arjun was already creating content and building an audience, but one gap remained: consistent, strategic audience growth. Several agencies had been tried before Growthic, yet there were no defined content buckets or repeatable ways to draw out his best stories. His LinkedIn presence still trailed the reputation he had built offline.",
    challengeStats: [
      { value: "Multiple", label: "Agencies Tried Before Growthic" },
      { value: "No Defined", label: "Content Buckets" },
      { value: "Untapped", label: "Founder Story Depth" },
    ],
    objectiveTitle: "Leading Voice in D2C & Early Stage Venture",
    objectiveText: "The objective was to position Arjun Vaidya as a leading voice in India's D2C and startup ecosystem on LinkedIn.",
    objectiveBullets: [
      "Establish him as a go-to thought leader for founders and D2C entrepreneurs.",
      "Attract the right investors, collaborators, and ecosystem players to his work.",
      "Give his founder story the digital reach it deserved.",
    ],
    approachPillars: [
      {
        number: "01",
        title: "Viral Story Mining",
        description: "Introduced bi-weekly structured interviews to identify and extract high-potential stories from his founder journey, becoming the core engine behind his most engaging posts.",
      },
      {
        number: "02",
        title: "Consistent Content Cadence",
        description: "Introduced a fixed posting schedule to keep his profile consistently active in the feed, building audience familiarity and compounding reach.",
      },
      {
        number: "03",
        title: "Defined Content Buckets",
        description: "Created four core content pillars: Founder Journey, D2C & Brand Building, Personal Reflections, and Topical Content.",
      },
      {
        number: "04",
        title: "Topical Content Strategy",
        description: "Actively tracked trending news and moments. 40% of his top posts were topical and became his highest-performing assets.",
      },
    ],
    resultsStats: [
      { value: "2.48M", label: "Decision Makers Reached", subtext: "High-value D2C founders & investors" },
      { value: "49K", label: "People Engaged", subtext: "Direct active community interaction" },
      { value: "8 Months", label: "To Build Content Engine", subtext: "Compounding audience system" },
      { value: "5,621", label: "Highest Single-Post Reactions", subtext: "Breakout viral founder narrative" },
      { value: "435", label: "Most Comments on Single Post", subtext: "Deep peer discussions" },
      { value: "~1,300", label: "Average Reactions per Post", subtext: "Scaled up from ~360 baseline" },
    ],
    chartTitle: "Month-on-Month Average Reaction Trajectory",
    chartSubtitle: "Average reactions per post scaling over 8 consecutive months",
    chartData: [
      { month: "Month 1", value: 400, label: "Baseline" },
      { month: "Month 2", value: 360 },
      { month: "Month 3", value: 400 },
      { month: "Month 4", value: 880, label: "Story Mining Breakthrough" },
      { month: "Month 5", value: 760 },
      { month: "Month 6", value: 1250, label: "Breakout Scale" },
      { month: "Month 7", value: 1150 },
      { month: "Month 8", value: 1300, label: "3.6x Steady State" },
    ],
    podcastTitle: "The Podcast That Grew With His Brand",
    podcastDescription: "Arjun's consistent LinkedIn presence made him a sought-after voice on podcasts across the D2C and startup space.",
    podcastCovers: [
      {
        episode: "Episode 32",
        title: "Bharat Sethi, Founder Rage Coffee",
        guest: "What's the right channel strategy for D2C brands? Online, offline or omni channel?",
        image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
      },
      {
        episode: "Episode 31",
        title: "Aakash Anand, Founder Bella Vita",
        guest: "House of Brands: What does it take to run one and scale to profitability?",
        image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80",
      },
      {
        episode: "Episode 29",
        title: "Tarun Joshi, Founder Join Ventures",
        guest: "Quick commerce vs. House of Brands: Future of Indian retail logistics.",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80",
      },
    ],
    transformationSteps: [
      {
        step: "01",
        title: "Increased Inbound Visibility",
        description: "Arjun's consistent presence made it easier for the right founders, investors, and ecosystem players to discover his work.",
      },
      {
        step: "02",
        title: "Recognised D2C Authority",
        description: "Arjun became a go-to voice for D2C, brand building, and the Indian startup ecosystem.",
      },
      {
        step: "03",
        title: "Podcast and Speaking Growth",
        description: "His LinkedIn presence brought in listeners for D2ABC and direct invites for keynotes across India.",
      },
      {
        step: "04",
        title: "Stronger Personal Brand Post-Exit",
        description: "Kept his founder story alive, opening inbound deal flow for V3 Ventures.",
      },
    ],
    bgColor: "#1a46ef",
    link: "/case-studies/arjun-vaidya",
  },
  {
    id: "crystal-crop-protection",
    slug: "crystal-crop-protection",
    title: "Crystal Crop Protection : Corporate Brand Engine",
    headline: "45K to 150K LinkedIn Followers: From Respected Leader to a Brand People Want to Associate With",
    subtitle: "How Growthic helped Crystal Crop Protection transform its LinkedIn presence into an employer branding and talent engine.",
    category: "Employer Branding",
    categories: ["Employer Branding", "Business", "One page"],
    image: "https://framerusercontent.com/images/cI1qWOyaYaQqH9R3P41ahyWJwo.png?width=1264&height=679",
    metrics: "+233.3%",
    heroMetricLabel: "Follower Growth (45K → 150K+)",
    clientCompany: "Crystal Crop Protection Limited",
    legacyStats: [
      { value: "150K+", label: "Top-Followed Agri Brand" },
      { value: "3x", label: "Employer-Brand Impact" },
      { value: "5,000+", label: "Distribution Network" },
    ],
    quote: "When employees began sharing posts, Crystal's voice finally felt alive.",
    challengeTitle: "The Visibility & Talent Gap",
    challenge: "Crystal's strong offline authority wasn't translating online, creating a gap in visibility and employer branding. Posts were irregular and lacked a clear brand voice, while careers messaging felt generic and failed to showcase the culture.",
    challengeStats: [
      { value: "Passive", label: "Notice Board Presence" },
      { value: "Generic", label: "Career Messaging" },
      { value: "0.8%", label: "Starting Engagement" },
    ],
    objectiveTitle: "Transforming Page into a Growth & Talent Engine",
    objectiveText: "The goal was to align Crystal's LinkedIn presence with its reality: a growth-driven, people-first company that cultivates learning and opportunity for its workforce.",
    approachPillars: [
      {
        number: "01",
        title: "Page Optimisation",
        description: "Revamped Crystal's profile with clear positioning, an updated 'About' section, and refreshed showcases for immediate brand credibility.",
      },
      {
        number: "02",
        title: "Consistent Cadence",
        description: "Established a weekly content rhythm strategically planned around agricultural seasons and key employer branding milestones.",
      },
      {
        number: "03",
        title: "Defined Content Buckets",
        description: "Created four thematic buckets: HR & Culture, R&D, CSR, and Milestones to maintain full-spectrum brand storytelling.",
      },
      {
        number: "04",
        title: "Created Original IPs",
        description: "Built proprietary content formats including 'Faces of Crystal', 'Life at Crystal', and 'Leadership Notes' to humanize the brand.",
      },
    ],
    beforeAfter: [
      { metric: "Posting Frequency", before: "2–3 posts/month", after: "10–20 posts/month" },
      { metric: "Avg. Reach / Post", before: "~3K reach", after: "~14K reach" },
      { metric: "Engagement Rate", before: "0.8%", after: "2.4% (3x lift)" },
      { metric: "Follower Base", before: "45K+", after: "150K+ followers" },
      { metric: "Tone of Voice", before: "Dry & Informational", after: "Story-Driven & Human" },
    ],
    resultsStats: [
      { value: "+233.3%", label: "Follower Growth", subtext: "Now among top-followed agri brands in India" },
      { value: "+180%", label: "Average Impressions", subtext: "Community-driven active interactions" },
      { value: "+3x", label: "Job Applications", subtext: "20–25 inbound applications daily" },
      { value: "~₹25,000", label: "Monthly Savings", subtext: "Saved on paid recruitment listings via organic reach" },
      { value: "2x", label: "Employee Advocacy", subtext: "Teams actively engaging and sharing posts" },
    ],
    socialComments: [
      {
        author: "Abhishek Nemade",
        role: "M.Sc. Agriculture Genetics & Plant Breeding",
        comment: "Congratulations to the Crystal Crop team on this remarkable milestone! Truly inspiring to see your commitment towards Atmanirbhar Bharat.",
      },
      {
        author: "Sharad Sikarwar",
        role: "Business Growth Strategist | Marketing & Alliances",
        comment: "Inspiring to see such impactful leadership in action. Congratulations to the team on setting a benchmark for all of us in the industry.",
      },
      {
        author: "Babu T",
        role: "Strategic HR Leader | Talent Strategy & Diversity",
        comment: "It's inspiring to see how your leadership team embraces healthy debate for the betterment of the farming community.",
      },
      {
        author: "Chandan Singh Rathore",
        role: "CEO, OnionSpice Private Limited",
        comment: "This new facility is more than infrastructure - it's a statement of intent. Automation, quality, and farmer-first thinking.",
      },
    ],
    bgColor: "#244712",
    link: "/case-studies/crystal-crop-protection",
  },
];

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