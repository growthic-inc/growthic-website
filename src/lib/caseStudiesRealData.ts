import type { CaseStudyItem } from "./types";

export type RealCaseStudyCategory =
  | "All projects"
  | "Personal Branding"
  | "Content Strategy"
  | "Employer Branding"
  | "Inbound & Acquisition"
  | "Social & ORM";

export const realCaseStudyCategories: RealCaseStudyCategory[] = [
  "All projects",
  "Personal Branding",
  "Content Strategy",
  "Employer Branding",
  "Inbound & Acquisition",
  "Social & ORM",
];

/**
 * Verified source-of-truth dataset for Growthic's 7 published case studies,
 * backed by client decks, platform analytics exports, and curated visual assets.
 */
export const realCaseStudiesData: CaseStudyItem[] = [
  {
    id: "ankur-aggarwal",
    slug: "ankur-aggarwal",
    aliases: ["ankur", "crystal-md"],
    title: "Ankur Aggarwal : Crystal Crop Protection",
    headline: "From limited LinkedIn presence to 30x follower growth",
    subtitle:
      "Growthic helped the Managing Director of Crystal Crop Protection turn decades of offline leadership into a consistent LinkedIn voice for India's agribusiness ecosystem.",
    category: "Personal Branding",
    categories: ["Personal Branding", "Content Strategy", "Employer Branding"],
    serviceLines: [
      { id: 1, slug: "authority-building", name: "Authority Building" },
      { id: 2, slug: "employer-branding", name: "Employer Branding" },
    ],
    year: "2026",
    image: "/images/case-studies/ankur-aggarwal/hero.png",
    showOnHomepage: true,
    homepageOrder: 1,
    metrics: "30x",
    heroMetricLabel: "Follower growth on LinkedIn (1,880 to 55,968)",
    clientName: "Ankur Aggarwal",
    clientRole: "Executive Chairman & Managing Director",
    clientCompany: "Crystal Crop Protection",
    clientAvatar: "/images/case-studies/ankur-aggarwal/hero.png",
    legacyStats: [
      { value: "30+ Years", label: "Company heritage" },
      { value: "₹3,000+ Cr", label: "Portfolio scale" },
      { value: "70+", label: "Brands across segments" },
    ],
    quote:
      "Before 2023, his offline credibility in Indian agribusiness was well established, while his personal LinkedIn presence remained largely inactive.",
    challengeTitle: "Credibility without regular digital visibility",
    challenge:
      "Ankur led a long-established agribusiness with over three decades of heritage, yet his personal LinkedIn profile sat at 1,880 followers. Posting was irregular with no defined narrative, leaving prospective talent, partners, and investors with little visibility into how senior leadership thought and operated.",
    challengeStats: [
      { value: "1,880", label: "Starting followers" },
      { value: "Irregular", label: "Posting cadence" },
      { value: "Limited", label: "Leadership visibility" },
    ],
    objectiveTitle: "Build a credible leadership voice in Indian agribusiness",
    objectiveText:
      "Position Ankur Aggarwal as an approachable thought leader for India's agricultural and business ecosystem while reinforcing trust with talent, partners, and investors.",
    objectiveBullets: [
      "Give Crystal Crop Protection a recognizable human leadership voice online.",
      "Attract skilled professionals and campus talent toward the company.",
      "Strengthen trust with partners, peers, and industry stakeholders.",
    ],
    approachTitle: "How Growthic built the system",
    approachPillars: [
      {
        number: "01",
        title: "Profile optimisation",
        description:
          "Rewrote the headline, About section, and Experience around a clear leadership narrative, paired with an aligned banner and portrait.",
      },
      {
        number: "02",
        title: "Consistent content cadence",
        description:
          "Set a repeatable rhythm of around eight posts per month so his perspective stayed familiar in the feed rather than appearing sporadically.",
      },
      {
        number: "03",
        title: "Four content pillars",
        description:
          "Organized topics across Industry Insights, Entrepreneurship, Personal Reflections, and Topical Content to balance expertise with human stories.",
      },
      {
        number: "04",
        title: "Recurring Thought Diary format",
        description:
          "Introduced Thought Diary, short reflection-led posts pairing lived experiences with practical business lessons that drove strong peer discussion.",
      },
    ],
    postProofEyebrow: "Content Pillar Examples",
    postProofTitle: "Four pillars backed by platform post performance",
    postProofSubtitle:
      "Actual LinkedIn post metrics across Entrepreneurship, Topical Content, Personal Reflections, and Industry Insights.",
    postScreenshots: [
      {
        title: "Reviewing managers in the presence of their teams",
        bucket: "Entrepreneurship",
        image: "/images/case-studies/ankur-aggarwal/post-1-entrepreneurship.png",
        metric: "66,403 Impressions",
        impressions: "66,403",
        comments: "96",
        reposts: "4",
        fit: "contain",
      },
      {
        title: "Reflections on the women who raised him",
        bucket: "Topical Content",
        image: "/images/case-studies/ankur-aggarwal/post-2-topical.png",
        metric: "40,268 Impressions",
        impressions: "40,268",
        comments: "58",
        fit: "contain",
      },
      {
        title: "A meaningful story from his father",
        bucket: "Personal Reflections",
        image: "/images/case-studies/ankur-aggarwal/post-3-father.png",
        metric: "31,632 Impressions",
        impressions: "31,632",
        comments: "120",
        fit: "contain",
      },
      {
        title: "Investment opportunity and changing farmer mindsets",
        bucket: "Industry Insights",
        image: "/images/case-studies/ankur-aggarwal/post-4-industry.png",
        metric: "40,521 Impressions",
        impressions: "40,521",
        comments: "45",
        fit: "contain",
      },
    ],
    resultsStats: [
      {
        value: "~30x",
        label: "Follower Growth",
        subtext: "Grew from 1,880 to 55,968 followers",
      },
      {
        value: "2.31M",
        label: "Total Impressions",
        subtext: "2,317,482 impressions (2,254,862 in Apr 2025 to Apr 2026 cumulative chart)",
      },
      {
        value: "265,684",
        label: "Members Reached",
        subtext: "Around 2.6 lakh reached on LinkedIn",
      },
      {
        value: "61,100",
        label: "Social Engagements",
        subtext: "57,952 reactions, 2,878 comments, 163 saves, 90 sends, 17 reposts",
      },
      {
        value: "+739%",
        label: "Engagement Increase",
        subtext: "Reported lift over baseline period",
      },
      {
        value: "Top 1%",
        label: "Industry SSI (Deck Label)",
        subtext: "Platform Social Selling Index benchmark",
      },
    ],
    analyticsScreenshot: "/images/case-studies/ankur-aggarwal/analytics.png",
    beforeAfterImage: "/images/case-studies/ankur-aggarwal/profile.png",
    beforeAfterCaption:
      "Optimised LinkedIn executive profile reflecting Crystal Crop Protection leadership positioning and 55K+ follower reach.",
    beforeAfter: [
      { metric: "LinkedIn followers", before: "1,880", after: "55,968 (~30x)" },
      { metric: "Posting cadence", before: "Irregular updates", after: "~8 structured posts/month" },
      { metric: "Narrative structure", before: "Ad-hoc announcements", after: "4 pillars + Thought Diary" },
      { metric: "Inbound opportunities", before: "Rare organic outreach", after: "Podcast & summit invites" },
    ],
    transformationSteps: [
      {
        step: "01",
        title: "Inbound industry visibility",
        description:
          "Partners, peers, and agribusiness professionals began discovering and following his work organically.",
      },
      {
        step: "02",
        title: "Speaking & podcast invitations",
        description:
          "Podcast hosts and summit organisers reached out directly after seeing his regular commentary on LinkedIn.",
      },
      {
        step: "03",
        title: "Reinforced employer appeal",
        description:
          "An approachable executive presence supported Crystal Crop Protection's attractiveness to prospective talent.",
      },
      {
        step: "04",
        title: "Complementary corporate lift",
        description:
          "Executive visibility grew alongside Crystal's own corporate presence without conflating their metrics.",
      },
    ],
    podcastTitle: "Summits, Panels & Leadership Visibility",
    podcastDescription:
      "Selected LinkedIn posts showcasing industry summits, policy panels, and leadership conversations.",
    podcastCovers: [
      {
        episode: "451 Reactions • 17 Comments",
        title: "Agri Business Summit 2025",
        guest: "Industry panel on evolving agribusiness technology and leadership.",
        image: "/images/case-studies/ankur-aggarwal/summit-1.png",
      },
      {
        episode: "667 Reactions • 21 Comments",
        title: "Viksit Bharat 2047 Leadership Forum",
        guest: "Discussing India's agricultural roadmap and farmer-first innovation.",
        image: "/images/case-studies/ankur-aggarwal/summit-2.png",
      },
      {
        episode: "515 Reactions • 12 Comments",
        title: "Podcast Conversation on Agribusiness",
        guest: "Long-form discussion on yield, sustainability, and rural impact.",
        image: "/images/case-studies/ankur-aggarwal/summit-3.png",
      },
    ],
    socialCommentsTitle: "Peer & Leadership Responses on LinkedIn",
    socialCommentsDescription:
      "Real reactions from agribusiness leaders, supply chain executives, and industry peers.",
    socialComments: [
      {
        author: "R.K. Goyal",
        role: "Managing Director, APAC Region",
        comment:
          "That's great dear Ankur jee. Next year hopefully we will also be part of this team of Young Tigers.",
      },
      {
        author: "Manish Prajapati",
        role: "Supply Chain Leader | Procurement",
        comment:
          "Truly commendable initiative! Focusing on high-impact use cases, aligning the team, and driving real business outcomes helps turn AI into a practical lever.",
      },
      {
        author: "Vishal Miraje",
        role: "Marketing Agronomist Development Planning",
        comment:
          "Top management spending time with field teams always strengthens the bonding. That's what you consistently do.",
      },
      {
        author: "Rishi Vasanthakumar",
        role: "Director, Syfero Synergetics",
        comment:
          "The best teams aren't built only on skill or performance, they're built on trust. Standing by your team during rough days builds loyalty.",
      },
      {
        author: "Amit Singh",
        role: "Agri Business Professional, ISB",
        comment:
          "The low attrition rate is a powerful sign that your coaching model is succeeding. Sincere congratulations to the Crystal leadership team.",
      },
      {
        author: "Hitesh Raval",
        role: "Head of HR & IR | Cultural Transformation",
        comment:
          "Moving from managing to coaching sets a strong benchmark for culture and leadership. Kudos for building leaders, not just employees.",
      },
    ],
    bgColor: "#0c287a",
    link: "/our-work/ankur-aggarwal",
  },
  {
    id: "crystal-crop-protection",
    slug: "crystal-crop-protection",
    aliases: ["crystal", "crystal-crop"],
    title: "Crystal Crop Protection : Corporate LinkedIn",
    headline: "How Crystal grew from 45K to 150K+ LinkedIn followers",
    subtitle:
      "Growthic turned Crystal Crop Protection's LinkedIn page from an irregular corporate noticeboard into a structured channel for brand visibility, employee advocacy, and talent attraction.",
    category: "Employer Branding",
    categories: ["Employer Branding", "Content Strategy"],
    serviceLines: [
      { id: 2, slug: "employer-branding", name: "Employer Branding" },
      { id: 3, slug: "content-engine", name: "Content Engine" },
    ],
    year: "2025",
    image: "/images/case-studies/crystal-crop-protection/hero.jpg",
    showOnHomepage: true,
    homepageOrder: 2,
    metrics: "150K+",
    heroMetricLabel: "Corporate followers (up from 45K+, +233.3% growth)",
    clientName: "Crystal Crop Protection",
    clientRole: "Corporate LinkedIn Page (2025 Snapshot)",
    clientCompany: "Crystal Crop Protection",
    clientAvatar: "/images/case-studies/crystal-crop-protection/logo.png",
    legacyStats: [
      { value: "152,976", label: "Followers at Sep 2025 snapshot" },
      { value: "5,104", label: "Organic new followers (32 days)" },
      { value: "₹25,000/mo", label: "Est. job-listing savings" },
    ],
    quote:
      "Turning a corporate LinkedIn page into a living employer brand where people, R&D milestones, and leadership stories show up consistently.",
    challengeTitle: "Strong offline stature without a cohesive employer voice",
    challenge:
      "Before 2023, Crystal Crop Protection's offline reputation in Indian agriculture did not carry through to its LinkedIn page. Posting stood at 2 to 3 updates a month, careers messaging felt generic, and prospective candidates had little window into workplace culture or R&D work.",
    challengeStats: [
      { value: "2-3/mo", label: "Starting post cadence" },
      { value: "0.8%", label: "Starting engagement rate" },
      { value: "~3K", label: "Average reach per post" },
    ],
    objectiveTitle: "Align LinkedIn with a people-first industrial brand",
    objectiveText:
      "Build a multi-purpose corporate page that strengthens visibility with prospective employees, partners, and stakeholders rather than publishing only static announcements.",
    objectiveBullets: [
      "Showcase workplace culture, people stories, and leadership perspective.",
      "Increase organic talent attraction and reduce paid job-board reliance.",
      "Encourage employees and leadership to engage and advocate for the brand.",
    ],
    approachTitle: "How Growthic restructured the corporate page",
    approachPillars: [
      {
        number: "01",
        title: "Page optimisation",
        description:
          "Updated corporate positioning, About copy, and visual showcases so every visitor encountered a cohesive employer identity.",
      },
      {
        number: "02",
        title: "Consistent weekly cadence",
        description:
          "Moved to 10 to 20 posts per month aligned with agricultural seasons, business milestones, and hiring priorities.",
      },
      {
        number: "03",
        title: "Four editorial buckets",
        description:
          "Balanced storytelling across HR & Culture, R&D & Leadership, CSR, and Business Milestones.",
      },
      {
        number: "04",
        title: "Original content IPs",
        description:
          "Created recurring formats including Faces of Crystal, Life at Crystal, and Leadership Notes to put employees front and centre.",
      },
    ],
    postProofEyebrow: "Editorial Buckets & Original IPs",
    postProofTitle: "People-first formats and corporate milestones",
    postProofSubtitle:
      "Highlights spanning acquisition news, Faces of Crystal, Life at Crystal, onboarding, and R&D leadership.",
    postScreenshots: [
      {
        title: "I&B Seeds Acquisition Milestone",
        bucket: "Milestones",
        image: "/images/case-studies/crystal-crop-protection/post-1-acquisition.png",
        metric: "1,933 Reactions",
        comments: "121",
        reposts: "16",
      },
      {
        title: "Welcome Aboard Leadership Onboarding",
        bucket: "HR & Culture",
        image: "/images/case-studies/crystal-crop-protection/post-2-welcome.png",
        metric: "1,210 Reactions",
        comments: "183",
      },
      {
        title: "R&D Foundation & 40-Year Journey",
        bucket: "R&D & Leadership",
        image: "/images/case-studies/crystal-crop-protection/post-3-leadership.png",
        metric: "902 Reactions",
        comments: "30",
      },
      {
        title: "Faces of Crystal & Life at Crystal",
        bucket: "Original IP",
        image: "/images/case-studies/crystal-crop-protection/post-4-faces.png",
        metric: "676 Reactions",
        comments: "36",
        reposts: "2",
      },
    ],
    resultsStats: [
      {
        value: "+233.3%",
        label: "Follower Growth",
        subtext: "Grew from 45K+ to 150K+ followers (152,976 at snapshot)",
      },
      {
        value: "3x",
        label: "Job Applications",
        subtext: "20 to 25 applications daily via LinkedIn reported after shift",
      },
      {
        value: "2.4%",
        label: "Engagement Rate",
        subtext: "Up from 0.8% baseline (3x engagement on people-first posts)",
      },
      {
        value: "+180%",
        label: "Average Impressions",
        subtext: "Average reach per post grew from ~3K to ~14K",
      },
      {
        value: "222,556",
        label: "Impressions (Aug 15 - Sep 15, 2025)",
        subtext: "+60.9% in the dated 30-day platform snapshot; 4,814 reactions, 264 comments",
      },
      {
        value: "11,955",
        label: "Page Views (Same Snapshot)",
        subtext: "4,580 unique visitors and 5,104 organic new followers in 32 days",
      },
    ],
    analyticsScreenshot: "/images/case-studies/crystal-crop-protection/analytics.png",
    beforeAfterImage: "/images/case-studies/crystal-crop-protection/linkedin-page.png",
    beforeAfterCaption:
      "Refreshed Crystal Crop Protection corporate LinkedIn page showing positioning, About overview, and 152K+ followers.",
    beforeAfter: [
      { metric: "Followers", before: "45K+", after: "150K+ (+233.3%)" },
      { metric: "Posting frequency", before: "2-3 posts/month", after: "10-20 posts/month" },
      { metric: "Average reach per post", before: "~3K", after: "~14K" },
      { metric: "Engagement rate", before: "0.8%", after: "2.4%" },
      { metric: "Content tone", before: "Informational noticeboard", after: "Story-driven and human" },
    ],
    transformationSteps: [
      {
        step: "01",
        title: "Organic recruitment pipeline",
        description:
          "LinkedIn began generating 20 to 25 daily job applications, reducing reliance on paid job listings.",
      },
      {
        step: "02",
        title: "Employee participation",
        description:
          "Internal teams regularly commented, shared, and appeared in Faces of Crystal and Life at Crystal.",
      },
      {
        step: "03",
        title: "Balanced brand narrative",
        description:
          "Combined R&D depth, CSR initiatives, and workplace stories on a single cohesive channel.",
      },
      {
        step: "04",
        title: "Category visibility",
        description:
          "Positioned Crystal among the top-followed agrochemical companies on LinkedIn in India at the time of the deck.",
      },
    ],
    socialCommentsTitle: "Community & Industry Response",
    socialCommentsDescription:
      "Comments from agriculture leaders, HR executives, and peers responding to Crystal's corporate updates.",
    socialComments: [
      {
        author: "Abhishek Nemade",
        role: "M.Sc. Agriculture Genetics & Plant Breeding",
        comment:
          "Congratulations to the Crystal Crop team on this remarkable milestone! Truly inspiring to see your commitment towards farmer progress.",
      },
      {
        author: "Sharad Sikarwar",
        role: "Business Growth Strategist | Marketing & Alliances",
        comment:
          "Inspiring to see such impactful leadership in action. Congratulations to the team on setting a benchmark for all of us in the industry.",
      },
      {
        author: "Babu T",
        role: "Strategic HR Leader | Talent Strategy & Diversity",
        comment:
          "It's inspiring to see how your leadership team embraces open debate for the betterment of the farming community.",
      },
      {
        author: "Chandan Singh Rathore",
        role: "CEO, OnionSpice Private Limited",
        comment:
          "This new facility is more than infrastructure. It is a clear statement on quality and farmer-first thinking.",
      },
    ],
    bgColor: "#244712",
    link: "/our-work/crystal-crop-protection",
  },
  {
    id: "arjun-vaidya",
    slug: "arjun-vaidya",
    aliases: ["arjun", "v3-ventures"],
    title: "Arjun Vaidya : V3 Ventures",
    headline: "From a stagnant audience to 2.48M decision makers reached",
    subtitle:
      "Growthic built a repeatable content system over eight months that brought Arjun's founder stories, D2C lessons, and investing perspective to a wider LinkedIn audience.",
    category: "Content Strategy",
    categories: ["Personal Branding", "Content Strategy"],
    serviceLines: [
      { id: 3, slug: "content-engine", name: "Content Engine" },
      { id: 1, slug: "authority-building", name: "Authority Building" },
    ],
    year: "2026",
    image: "/images/case-studies/arjun-vaidya/hero.png",
    showOnHomepage: true,
    homepageOrder: 3,
    metrics: "2.48M",
    heroMetricLabel: "Decision makers reached (deck terminology) | 49K engaged",
    clientName: "Arjun Vaidya",
    clientRole: "Co-Founder, V3 Ventures | Founder, Dr. Vaidya's (Acquired)",
    clientCompany: "V3 Ventures",
    clientAvatar: "/images/case-studies/arjun-vaidya/hero.png",
    legacyStats: [
      { value: "2M+", label: "Customers scaled at Dr. Vaidya's" },
      { value: "80+", label: "Products launched (pre-exit)" },
      { value: "Forbes 30U30", label: "Asia Healthcare & Science (2019)" },
    ],
    quote:
      "He already had a strong founder track record. What was missing was a structured system to surface and publish those stories consistently.",
    challengeTitle: "Stagnant growth despite strong offline credibility",
    challenge:
      "Arjun had already scaled and exited Dr. Vaidya's before co-founding V3 Ventures, and multiple agencies had previously managed his LinkedIn. Without defined content pillars or an editorial interview loop, audience growth plateaued and posting stayed inconsistent.",
    challengeStats: [
      { value: "Multiple", label: "Prior agencies tried" },
      { value: "None", label: "Defined content pillars" },
      { value: "~360-400", label: "Early avg reactions/post" },
    ],
    objectiveTitle: "Build an editorial engine for D2C and early-stage investing",
    objectiveText:
      "Give Arjun's founder experience and post-exit transition into venture investing a consistent, recognizable presence on LinkedIn.",
    objectiveBullets: [
      "Surface authentic founder anecdotes and D2C operating lessons systematically.",
      "Build steady monthly momentum with founders, investors, and ecosystem peers.",
      "Support listener discovery for his podcast D2ABC and live speaking invitations.",
    ],
    approachTitle: "How Growthic built the 8-month content engine",
    approachPillars: [
      {
        number: "01",
        title: "Bi-weekly story mining",
        description:
          "Ran structured bi-weekly interviews with Arjun to draw out specific founder decisions, personal milestones, and tactical lessons.",
      },
      {
        number: "02",
        title: "Consistent publishing cadence",
        description:
          "Established a predictable posting rhythm to build familiarity and cumulative reach across the startup feed.",
      },
      {
        number: "03",
        title: "Four defined content pillars",
        description:
          "Focused publishing across Founder Journey, D2C & Brand Building, Personal Reflections, and Topical Content.",
      },
      {
        number: "04",
        title: "Responsive topical commentary",
        description:
          "Tracked timely D2C and startup moments; 40% of Arjun's top-performing posts came from fast topical perspectives.",
      },
    ],
    postProofEyebrow: "Example Content & Reach",
    postProofTitle: "Selected LinkedIn posts from the campaign",
    postProofSubtitle:
      "Example posts spanning personal milestones, co-founder lessons, and founder ecosystem events.",
    postScreenshots: [
      {
        title: "Personal milestone: purchasing and inaugurating a home",
        bucket: "Personal Reflections",
        image: "/images/case-studies/arjun-vaidya/post-1-home.png",
        metric: "4,193 Reactions",
        comments: "431",
        reposts: "7",
      },
      {
        title: "Picking a co-founder with complementary skills",
        bucket: "Founder Journey",
        image: "/images/case-studies/arjun-vaidya/post-2-cofounder.png",
        metric: "748 Reactions",
        comments: "48",
      },
      {
        title: "A founder bringing her baby to a Pune startup meetup",
        bucket: "D2C Ecosystem",
        image: "/images/case-studies/arjun-vaidya/post-3-meetup.png",
        metric: "796 Reactions",
        comments: "61",
        reposts: "6",
      },
      {
        title: "D2C Insider CXO Meets with 270+ founders in Mumbai",
        bucket: "Community & Panels",
        image: "/images/case-studies/arjun-vaidya/post-4-cxomeets.png",
        metric: "699 Reactions",
        comments: "78",
        reposts: "7",
      },
    ],
    resultsStats: [
      {
        value: "2.48M",
        label: "Decision Makers Reached",
        subtext: "Reported in campaign deck",
      },
      {
        value: "49K",
        label: "People Engaged",
        subtext: "Active reactions, comments, and shares",
      },
      {
        value: "8 Months",
        label: "Content Engine Build",
        subtext: "Month 1 (~400) to Month 8 (~1,300 avg reactions)",
      },
      {
        value: "5,621",
        label: "Highest Reactions (1 Post)",
        subtext: "Peak single-post reaction volume; 435 highest comments",
      },
      {
        value: "~1,300",
        label: "Avg Reactions / Post (Mo 8)",
        subtext: "3.25x baseline based on rounded monthly averages",
      },
      {
        value: "40%",
        label: "Topical Top-Post Share",
        subtext: "Share of top posts driven by timely industry commentary",
      },
    ],
    chartTitle: "Eight-Month Trajectory: Average Reactions per Post",
    chartSubtitle: "Approximate monthly average reactions reported from Month 1 (~400) to Month 8 (~1,300)",
    chartData: [
      { month: "Month 1", value: 400, label: "~400" },
      { month: "Month 2", value: 360, label: "~360" },
      { month: "Month 3", value: 400, label: "~400" },
      { month: "Month 4", value: 880, label: "~880" },
      { month: "Month 5", value: 760, label: "~760" },
      { month: "Month 6", value: 1250, label: "~1,250" },
      { month: "Month 7", value: 1150, label: "~1,150" },
      { month: "Month 8", value: 1300, label: "~1,300" },
    ],
    beforeAfterImage: "/images/case-studies/arjun-vaidya/profile-banner.png",
    beforeAfterCaption:
      "Optimised LinkedIn profile header and positioning linking Dr. Vaidya's exit with V3 Ventures investing focus.",
    transformationSteps: [
      {
        step: "01",
        title: "Stronger founder discoverability",
        description:
          "Easier discovery among D2C founders, operators, and early-stage investors.",
      },
      {
        step: "02",
        title: "Clear post-exit identity",
        description:
          "Supported his transition from operator to early-stage investor at V3 Ventures.",
      },
      {
        step: "03",
        title: "Podcast audience growth",
        description:
          "Supported listener interest for D2ABC and inbound podcast guest invitations.",
      },
      {
        step: "04",
        title: "Panels and keynote invites",
        description:
          "Consistent LinkedIn visibility translated into direct invitations for startup events and panels.",
      },
    ],
    podcastTitle: "D2ABC Podcast & Speaking Moments",
    podcastDescription:
      "Episodes and panel appearances highlighted alongside the LinkedIn growth campaign.",
    podcastCovers: [
      {
        episode: "Episode 32 • 346 Reactions",
        title: "Bharat Sethi, Founder Rage Coffee",
        guest: "Channel strategy for D2C brands across online, offline, and omnichannel.",
        image: "/images/case-studies/arjun-vaidya/podcast-ep32.png",
      },
      {
        episode: "Episode 31 • 275 Reactions",
        title: "Aakash Anand, Founder Bella Vita",
        guest: "Building and scaling a profitable House of Brands.",
        image: "/images/case-studies/arjun-vaidya/podcast-ep31.png",
      },
      {
        episode: "Episode 29 • 217 Reactions",
        title: "Tarun Joshi, Founder Join Ventures",
        guest: "Quick commerce vs. House of Brands in Indian retail.",
        image: "/images/case-studies/arjun-vaidya/podcast-ep29.png",
      },
    ],
    bgColor: "#1a46ef",
    link: "/our-work/arjun-vaidya",
  },
  {
    id: "sasha-tan",
    slug: "sasha-tan",
    aliases: ["sasha"],
    title: "Sasha Tan : Brand Strategy Consultancy",
    headline: "370 inbound lead responses through LinkedIn personal branding",
    subtitle:
      "Growthic aligned Sasha's positioning and content with the founders she wanted to reach, turning LinkedIn from an awareness channel into an inbound consulting pipeline.",
    category: "Inbound & Acquisition",
    categories: ["Personal Branding", "Inbound & Acquisition"],
    serviceLines: [
      { id: 4, slug: "demand-acceleration", name: "Demand Acceleration" },
      { id: 1, slug: "authority-building", name: "Authority Building" },
    ],
    year: "2026",
    image: "/images/case-studies/sasha-tan/hero.jpg",
    metrics: "370",
    heroMetricLabel: "Inbound lead responses (350+ deck headline; ~3.4x followers)",
    clientName: "Sasha Tan",
    clientRole: "Brand Strategy Consultant & Startup Advisor",
    clientCompany: "Sasha's Brand Strategy Consultancy",
    clientAvatar: "/images/case-studies/sasha-tan/hero.jpg",
    legacyStats: [
      { value: "$530M+", label: "Brand value history (pre-Growthic)" },
      { value: "70+", label: "Brands coached & consulted" },
      { value: "Forbes 30U30", label: "Asia honoree (2017)" },
    ],
    quote:
      "Readers engaged with her content, but posts had no clear conversion path. Reframing positioning and hooks turned attention into direct inquiries.",
    challengeTitle: "Attention without a clear inbound conversion path",
    challenge:
      "Sasha brought deep credentials in brand positioning and already had an active LinkedIn following of 7,785. However, multiple previous agencies had failed to turn reader engagement into consulting inquiries because content lacked structured pillars and clear next-step calls to action.",
    challengeStats: [
      { value: "7,785", label: "Starting followers" },
      { value: "Low", label: "Post-to-inquiry conversion" },
      { value: "Multiple", label: "Prior agencies tried" },
    ],
    objectiveTitle: "Turn LinkedIn attention into qualified consulting inquiries",
    objectiveText:
      "Position Sasha as a clear authority for founders wanting category-first positioning, while building a natural CTA mechanism inside her content.",
    objectiveBullets: [
      "Realign profile positioning to speak directly to ideal founder clients.",
      "Engineer sharper hooks and multi-draft editorial quality on every post.",
      "Use keyword-driven CTAs so interested founders initiate DM or comment inquiries.",
    ],
    approachTitle: "How Growthic built an inbound consulting system",
    approachPillars: [
      {
        number: "01",
        title: "Profile overhaul",
        description:
          "Rewrote her LinkedIn headline, About, and Featured sections specifically around founders seeking high-conversion positioning.",
      },
      {
        number: "02",
        title: "Hook & copy engineering",
        description:
          "Iterated hooks, opening lines, and audience-first framing across multiple drafts before publishing.",
      },
      {
        number: "03",
        title: "CTA-led content system",
        description:
          "Designed posts with keyword-based CTAs prompting comment or DM replies, generating 370 tracked inbound lead responses.",
      },
      {
        number: "04",
        title: "Four content pillars",
        description:
          "Published across Brand Breakdowns, Conversion Psychology, Breakthrough Mindset, and Founder Journey.",
      },
    ],
    postProofEyebrow: "Profile & Positioning Evidence",
    postProofTitle: "Desktop and mobile LinkedIn positioning",
    postProofSubtitle:
      "Optimised profile banner, clear headline offer, Featured proof, and Services positioning.",
    postScreenshots: [
      {
        title: "Desktop Profile Banner & Value Proposition",
        bucket: "Profile Positioning",
        image: "/images/case-studies/sasha-tan/profile-banner.png",
        metric: "27,561 Followers Shown",
        fit: "contain",
      },
      {
        title: "Mobile Profile, About & Featured Services",
        bucket: "Conversion Path",
        image: "/images/case-studies/sasha-tan/profile-mobile.png",
        metric: "370 Lead Responses",
        fit: "contain",
      },
    ],
    resultsStats: [
      {
        value: "370",
        label: "Inbound Lead Responses",
        subtext: "DM and comment inquiries generated via CTA-led posts (350+ cover metric)",
      },
      {
        value: "~3.4x",
        label: "Follower Growth",
        subtext: "Scaled from 7,785 to 26,827 followers",
      },
      {
        value: "224,025",
        label: "Peak Weekly Impressions",
        subtext: "Highest single-week LinkedIn impression volume reported",
      },
      {
        value: "#1 Malaysia",
        label: "Favikon Category Rank (Oct 2026)",
        subtext: "Branding & Brand Marketing; #42 worldwide top 200; Influence score 92.0",
      },
    ],
    analyticsScreenshot: "/images/case-studies/sasha-tan/analytics-favikon.png",
    beforeAfterImage: "/images/case-studies/sasha-tan/profile-banner.png",
    beforeAfterCaption:
      "Refreshed LinkedIn header and Featured section communicating clear positioning for founder clients.",
    beforeAfter: [
      { metric: "Followers", before: "7,785", after: "26,827 (~3.4x)" },
      { metric: "Inbound pipeline", before: "Inconsistent inquiries", after: "370 inbound lead responses" },
      { metric: "Content structure", before: "No defined buckets", after: "4 conversion-aligned pillars" },
      { metric: "Category rank (Favikon, Oct 2026)", before: "Unranked baseline", after: "#1 Malaysia / #42 Worldwide" },
    ],
    transformationSteps: [
      {
        step: "01",
        title: "Direct consulting touchpoint",
        description:
          "LinkedIn shifted from a passive awareness feed into an active source of inbound founder conversations.",
      },
      {
        step: "02",
        title: "Category recognition",
        description:
          "Ranked #1 in Branding & Brand Marketing in Malaysia and #42 worldwide (Favikon, October 2026).",
      },
      {
        step: "03",
        title: "Clear profile conversion path",
        description:
          "Updated headline and Services sections gave visiting founders immediate context to reach out.",
      },
      {
        step: "04",
        title: "Compounding content loops",
        description:
          "Consistent audience growth reinforced inquiry quality across brand strategy topics.",
      },
    ],
    bgColor: "#311b92",
    link: "/our-work/sasha-tan",
  },
  {
    id: "yubha",
    slug: "yubha",
    aliases: ["sovit-manjani", "yubha-sovit-manjani"],
    title: "YUBHA : Sovit Manjani",
    headline: "How LinkedIn became YUBHA's primary inbound customer acquisition channel",
    subtitle:
      "For a niche financial certification brand, Growthic combined CEO-led thought leadership and company-page credibility to generate 200+ qualified inbound inquiries organically.",
    category: "Inbound & Acquisition",
    categories: ["Inbound & Acquisition", "Personal Branding"],
    serviceLines: [
      { id: 4, slug: "demand-acceleration", name: "Demand Acceleration" },
      { id: 1, slug: "authority-building", name: "Authority Building" },
    ],
    year: "2026",
    image: "/images/case-studies/yubha/hero.png",
    metrics: "200+",
    heroMetricLabel: "Qualified inbound inquiries (100% from LinkedIn in sample)",
    clientName: "Sovit Manjani",
    clientRole: "CEO, YUBHA (Chartered Market Technician Training)",
    clientCompany: "YUBHA",
    clientAvatar: "/images/case-studies/yubha/speaking.png",
    legacyStats: [
      { value: "2020", label: "Founded" },
      { value: "600+", label: "Candidates coached (prior career)" },
      { value: "60+", label: "Live batches led" },
    ],
    quote:
      "Prospective CMT candidates discovered Sovit through his personal guidance posts, checked YUBHA's page for batch details, and messaged directly.",
    challengeTitle: "High-trust niche market with inconsistent acquisition",
    challenge:
      "YUBHA prepares traders and analysts for the Chartered Market Technician (CMT) certification. Despite Sovit's decade of teaching experience, qualified inbound inquiries depended heavily on referrals and ad-hoc outreach because broad social content did not address certification doubts.",
    challengeStats: [
      { value: "Niche", label: "CMT aspirant audience" },
      { value: "Referral-led", label: "Prior pipeline mix" },
      { value: "Fragmented", label: "Digital footprint" },
    ],
    objectiveTitle: "Build an organic two-part LinkedIn acquisition funnel",
    objectiveText:
      "Identify where prospective CMT candidates research career steps, build trust through education before asking for enrollment, and turn LinkedIn into a repeatable acquisition ecosystem.",
    objectiveBullets: [
      "Position Sovit as a trusted CMT mentor through personal-profile content.",
      "Establish YUBHA's company page as institutional proof for program evaluation.",
      "Connect discovery on Sovit's feed directly to qualified certification inquiries.",
    ],
    approachTitle: "The dual-channel LinkedIn conversion model",
    approachPillars: [
      {
        number: "01",
        title: "CEO credibility & guidance",
        description:
          "Used Sovit's personal profile (22,027 followers) to answer real trader and analyst questions, building direct trust.",
      },
      {
        number: "02",
        title: "Intent-aligned content",
        description:
          "Focused topics on CMT career opportunities, exam prep realities, and certification comparisons candidates actively weigh.",
      },
      {
        number: "03",
        title: "Institutional company page",
        description:
          "Built YUBHA's company page (8,000+ followers) around program structure, learner outcomes, and academic credibility.",
      },
      {
        number: "04",
        title: "Connected inquiry ecosystem",
        description:
          "Prospects engaged with Sovit's posts, evaluated YUBHA's page, and reached out via LinkedIn DMs for guidance.",
      },
    ],
    postProofEyebrow: "Redacted Inbound Inquiry Evidence",
    postProofTitle: "Qualified certification inquiries received on LinkedIn",
    postProofSubtitle:
      "Sample LinkedIn messages from working finance professionals and CFA/CMT candidates (sender names and avatars redacted for privacy).",
    postScreenshots: [
      {
        title: "Inquiry regarding post-CMT career paths",
        bucket: "Inbound DM Sample 01",
        image: "/images/case-studies/yubha/dm-1-cmt-career.png",
        metric: "Career Guidance",
        fit: "contain",
      },
      {
        title: "CFA Level III candidate seeking CMT L1 prep guidance",
        bucket: "Inbound DM Sample 02",
        image: "/images/case-studies/yubha/dm-2-cmt-l1.png",
        metric: "High-Intent Lead",
        fit: "contain",
      },
      {
        title: "CFA holder evaluating CMT relevance for investing",
        bucket: "Inbound DM Sample 03",
        image: "/images/case-studies/yubha/dm-3-cfa-cmt.png",
        metric: "Program Evaluation",
        fit: "contain",
      },
      {
        title: "Finance manager weighing CMT vs. CFA specialization",
        bucket: "Inbound DM Sample 04",
        image: "/images/case-studies/yubha/dm-4-guidance.png",
        metric: "Direct Consultation",
        fit: "contain",
      },
    ],
    resultsStats: [
      {
        value: "200+",
        label: "Qualified Inbound Queries",
        subtext: "Prospective CMT candidates requesting certification guidance",
      },
      {
        value: "100%",
        label: "LinkedIn Source (Sample)",
        subtext: "All recorded inbound inquiries in the case-study sample originated on LinkedIn",
      },
      {
        value: "30,000+",
        label: "Combined Followers",
        subtext: "22,027 on Sovit Manjani's profile + 8,000+ on YUBHA company page",
      },
    ],
    beforeAfterImage: "/images/case-studies/yubha/banner.png",
    beforeAfterCaption:
      "CEO-led thought leadership paired with YUBHA's corporate LinkedIn presence to nurture prospects before enrollment.",
    transformationSteps: [
      {
        step: "01",
        title: "Primary organic channel",
        description:
          "LinkedIn became YUBHA's primary inbound inquiry channel, reducing dependence on cold outbound.",
      },
      {
        step: "02",
        title: "Educated buyer conversations",
        description:
          "Prospects arrived already familiar with Sovit's perspective and YUBHA's training model.",
      },
      {
        step: "03",
        title: "Institutional backup",
        description:
          "The company page reinforced program depth whenever leads evaluated YUBHA after reading CEO posts.",
      },
      {
        step: "04",
        title: "Repeatable funnel",
        description:
          "Structured content cadence replaced irregular posting with steady prospect discovery.",
      },
    ],
    testimonialQuote:
      "After a meeting with Growthic, they grasped our trading nuances and targeted the right audience. In just a month, our LinkedIn visibility rose by 90%, and business page engagements increased by over 50%.",
    testimonialAuthor: "Sovit Manjani, CEO at YUBHA",
    bgColor: "#0f3d4c",
    link: "/our-work/yubha",
  },
  {
    id: "dhoomimal-art-gallery",
    slug: "dhoomimal-art-gallery",
    aliases: ["dmg", "dhoomimal"],
    title: "Dhoomimal Art Gallery : Instagram",
    headline: "How a 90-year-old art gallery grew engagement 18x on Instagram",
    subtitle:
      "Growthic reimagined Dhoomimal Art Gallery's Instagram as a digital exhibition experience, bringing gallery history, artists, and curated shows to contemporary audiences.",
    category: "Content Strategy",
    categories: ["Content Strategy", "Social & ORM"],
    serviceLines: [
      { id: 3, slug: "content-engine", name: "Content Engine" },
      { id: 5, slug: "digital-presence", name: "Digital Presence" },
    ],
    year: "2026",
    image: "/images/case-studies/dhoomimal-art-gallery/hero.png",
    metrics: "18x",
    heroMetricLabel: "Engagement growth (81 to 1,520 comparison; 979,000+ impressions)",
    clientName: "Dhoomimal Art Gallery",
    clientRole: "Instagram Strategy (@dhoomimalgallery)",
    clientCompany: "Dhoomimal Art Gallery",
    clientAvatar: "/images/case-studies/dhoomimal-art-gallery/gallery-wall.png",
    legacyStats: [
      { value: "1936", label: "Year established" },
      { value: "90 Years", label: "Curatorial heritage" },
      { value: "10+", label: "Art history publications" },
    ],
    quote:
      "Exhibitions used to disappear once the physical show ended. Instagram became an ongoing gallery room that carries each show's story further.",
    challengeTitle: "A limited, unstructured Instagram presence for a historic institution",
    challenge:
      "Established in 1936 and associated with modern masters including F. N. Souza, M. F. Husain, and Jamini Roy, Dhoomimal Art Gallery had strong physical stature. On Instagram, however, the feed appeared fragmented with inconsistent layouts and little narrative tying exhibitions together for younger collectors.",
    challengeStats: [
      { value: "81", label: "Baseline engagement metric" },
      { value: "Fragmented", label: "Prior feed layout" },
      { value: "Offline-heavy", label: "Discovery channel" },
    ],
    objectiveTitle: "Extend exhibitions digitally while honoring 90 years of heritage",
    objectiveText:
      "Build a cohesive visual identity and storytelling cadence on @dhoomimalgallery so collectors and younger art audiences discover exhibitions online.",
    objectiveBullets: [
      "Turn each exhibition into an ongoing story spanning artist context and curatorial depth.",
      "Unify grid aesthetics, carousel layouts, and typography across the Instagram feed.",
      "Use reels and motion storytelling to reach non-followers without diluting institutional tone.",
    ],
    approachTitle: "How Growthic rebuilt the digital gallery experience",
    approachPillars: [
      {
        number: "01",
        title: "Exhibition & heritage storytelling",
        description:
          "Crafted narratives around curatorial notes, artist lineage, and show context so audiences could explore exhibitions online.",
      },
      {
        number: "02",
        title: "Journey-based content buckets",
        description:
          "Structured posts around Awareness (discovery), Consideration (curatorial depth), and Intent (gallery visit prompts).",
      },
      {
        number: "03",
        title: "Visual identity revamp",
        description:
          "Standardized exhibition templates, carousel pacing, and typography so the grid read like a unified art institution.",
      },
      {
        number: "04",
        title: "Modern reels & motion formats",
        description:
          "Introduced reels and behind-the-scenes clips reaching 46.9K views on a standout reel while maintaining editorial restraint.",
      },
    ],
    postProofEyebrow: "Instagram Content Insights",
    postProofTitle: "Reel views and organic exhibition reach",
    postProofSubtitle:
      "Top performing Instagram content sorted by views (46.9K top reel) and accounts reached (5.9K top post).",
    postScreenshots: [
      {
        title: "Top Reels & Posts by Views (46.9K Peak Reel)",
        bucket: "Instagram Views",
        image: "/images/case-studies/dhoomimal-art-gallery/post-1-reels.jpg",
        metric: "46.9K Top Reel",
        impressions: "46.9K",
        fit: "contain",
      },
      {
        title: "Top Exhibition Posts by Accounts Reached (5.9K Peak)",
        bucket: "Organic Reach",
        image: "/images/case-studies/dhoomimal-art-gallery/post-2-reach.jpg",
        metric: "5.9K Reach",
        impressions: "5.9K",
        fit: "contain",
      },
    ],
    resultsStats: [
      {
        value: "18x",
        label: "Engagement Growth",
        subtext: "81 to 1,520 comparison in deck (approx. 18.77x)",
      },
      {
        value: "19,687",
        label: "Total Engagements",
        subtext: "Cumulative Instagram interactions reported",
      },
      {
        value: "979,000+",
        label: "Total Impressions",
        subtext: "Cumulative Instagram impressions reported",
      },
      {
        value: "164,506",
        label: "90-Day Views (25 Feb - 24 May)",
        subtext: "Subset snapshot: 35.1% from non-followers; 6,272 interactions",
      },
      {
        value: "12,605",
        label: "Followers at Snapshot",
        subtext: "+4.0% (+482 net) in 90-day snapshot; 50% women / 50% men",
      },
      {
        value: "46.9K",
        label: "Top Reel Views",
        subtext: "749 likes, 6 comments, 27 shares on top reel",
      },
    ],
    analyticsScreenshot: "/images/case-studies/dhoomimal-art-gallery/analytics.png",
    beforeAfterImage: "/images/case-studies/dhoomimal-art-gallery/ig-transformation.png",
    beforeAfterCaption:
      "Left: unstructured pre-campaign Instagram grid. Center & Right: revamped @dhoomimalgallery profile (12.6K followers) and curated exhibition grid.",
    beforeAfter: [
      { metric: "Engagement benchmark", before: "81", after: "1,520 (18x)" },
      { metric: "Feed visual identity", before: "Mixed, unformatted posts", after: "Standardized gallery templates" },
      { metric: "Non-follower view share", before: "Minimal organic discovery", after: "35.1% in 90-day snapshot" },
      { metric: "Short-form video", before: "Limited reel cadence", after: "46.9K views on top reel" },
    ],
    transformationSteps: [
      {
        step: "01",
        title: "Consistent gallery identity",
        description:
          "Digital feed finally matched the visual discipline of DMG's physical Connaught Place galleries.",
      },
      {
        step: "02",
        title: "Permanent exhibition archive",
        description:
          "Each show gained structured storytelling that remained discoverable after closing night.",
      },
      {
        step: "03",
        title: "New audience discovery",
        description:
          "35.1% of views and 36.7% of interactions in the 90-day snapshot came from non-followers.",
      },
      {
        step: "04",
        title: "Balanced collector demographics",
        description:
          "Reached an even 50% women / 50% men audience split across art buyers and cultural audiences.",
      },
    ],
    bgColor: "#4a1c17",
    link: "/our-work/dhoomimal-art-gallery",
  },
  {
    id: "kiwi",
    slug: "kiwi",
    aliases: ["65", "kiwi-orm", "gokiwi"],
    title: "Kiwi : Reddit, Quora & YouTube ORM",
    headline: "128,300 organic Reddit views: building Kiwi's visibility where credit card decisions happen",
    subtitle:
      "Growthic helped Kiwi establish factual visibility across high-intent credit card threads on Reddit, Quora, and YouTube where Indian consumers compare options.",
    category: "Social & ORM",
    categories: ["Social & ORM", "Content Strategy"],
    serviceLines: [
      { id: 5, slug: "digital-presence", name: "Digital Presence" },
      { id: 4, slug: "demand-acceleration", name: "Demand Acceleration" },
    ],
    year: "2026",
    image: "/images/case-studies/kiwi/hero.png",
    metrics: "128,300",
    heroMetricLabel: "Organic Reddit views | 800+ Quora answer upvotes",
    clientName: "Kiwi",
    clientRole: "UPI-Native Credit Card & Payments",
    clientCompany: "Kiwi",
    clientAvatar: "/images/case-studies/kiwi/card-visual.png",
    legacyStats: [
      { value: "₹100 Cr+", label: "Monthly spends (deck background)" },
      { value: "586+", label: "Cities active (deck background)" },
      { value: "581,911+", label: "Merchant txns (deck background)" },
    ],
    quote:
      "When consumers research credit cards in India, they check Reddit and Quora first. Showing up there with clear, factual answers changed how Kiwi appeared in those discussions.",
    challengeTitle: "High search-intent discussions happening without a structured Kiwi presence",
    challenge:
      "While Kiwi was growing rapidly in UPI-enabled credit payments, competing cards dominated credit card research threads on Reddit and Quora. Questions about rewards, cashback mechanics, and everyday UPI payments went unanswered systematically, leaving early community sentiment mixed.",
    challengeStats: [
      { value: "Unstructured", label: "Reddit & Quora footprint" },
      { value: "Split", label: "Early community sentiment" },
      { value: "Crowded", label: "Fintech card comparisons" },
    ],
    objectiveTitle: "Meet prospective cardholders inside high-intent communities",
    objectiveText:
      "Make Kiwi more discoverable and accurately understood on Reddit, Quora, and YouTube by answering real user questions clearly and constructively.",
    objectiveBullets: [
      "Clarify campaign-period product differentiators around UPI QR payments and cashback structure.",
      "Participate constructively inside active Indian personal-finance communities.",
      "Address product doubts directly on relevant YouTube card review videos and Quora threads.",
    ],
    approachTitle: "Three-platform community & ORM execution",
    approachPillars: [
      {
        number: "01",
        title: "Reddit community threads",
        description:
          "Participated in and initiated transparent discussions across r/CreditCardsIndia, r/IndiaFinance, and r/IndianCreditCards.",
      },
      {
        number: "02",
        title: "Quora SEO-led Q&A",
        description:
          "Targeted high-intent credit card comparison queries with structured, factual answers earning 800+ Quora upvotes.",
      },
      {
        number: "03",
        title: "YouTube comment engagement",
        description:
          "Monitored credit card review videos for viewer questions about Kiwi and provided direct, helpful product clarifications.",
      },
      {
        number: "04",
        title: "Focused differentiator narratives",
        description:
          "Kept messaging anchored around everyday UPI payment utility and campaign cashback positioning.",
      },
    ],
    postProofEyebrow: "Reddit Post Insights",
    postProofTitle: "Thread-level reach and community reception on Reddit",
    postProofSubtitle:
      "Two showcase threads from r/CreditCardsIndia with views, upvotes, comments, and India audience share.",
    postScreenshots: [
      {
        title: "Thread evaluating Kiwi cashback on r/CreditCardsIndia",
        bucket: "Reddit Thread 01",
        image: "/images/case-studies/kiwi/post-1-cashback.png",
        metric: "38K Views • 93.2% Upvotes",
        impressions: "38K views",
        comments: "45 comments",
        reposts: "64 upvotes",
        fit: "contain",
      },
      {
        title: "Thread discussing Kiwi Neon on r/CreditCardsIndia",
        bucket: "Reddit Thread 02",
        image: "/images/case-studies/kiwi/post-2-neon.png",
        metric: "27K Views • 87% Upvotes",
        impressions: "27K views",
        comments: "85 comments",
        reposts: "34 upvotes",
        fit: "contain",
      },
    ],
    resultsStats: [
      {
        value: "128,300",
        label: "Organic Reddit Views",
        subtext: "Total Reddit thread views reported across campaign",
      },
      {
        value: "800+",
        label: "Quora Answer Upvotes",
        subtext: "Cumulative upvotes across high-intent Quora responses",
      },
      {
        value: "93.2%",
        label: "Upvote Ratio (Thread 1)",
        subtext: "38K views, 64 upvotes, 45 comments, 96.7% views from India",
      },
      {
        value: "87%",
        label: "Upvote Ratio (Thread 2)",
        subtext: "27K views, 34 upvotes, 85 comments, 97.2% views from India",
      },
    ],
    analyticsScreenshot: "/images/case-studies/kiwi/analytics.png",
    beforeAfterImage: "/images/case-studies/kiwi/card-visual.png",
    beforeAfterCaption:
      "Campaign product visual highlighting UPI QR credit card convenience during the ORM engagement.",
    transformationSteps: [
      {
        step: "01",
        title: "Visibility in research spaces",
        description:
          "Established structured, searchable presence where Indian users actively compare UPI credit cards.",
      },
      {
        step: "02",
        title: "High India audience relevance",
        description:
          "Over 96% of thread views in the featured Reddit insights came directly from India.",
      },
      {
        step: "03",
        title: "Strong thread reception",
        description:
          "Showcase threads achieved 87% and 93.2% positive upvote ratios alongside active user Q&A.",
      },
      {
        step: "04",
        title: "Clearer product understanding",
        description:
          "Addressed questions on rewards, eligibility, and everyday scan-and-pay usage across Reddit, Quora, and YouTube.",
      },
    ],
    bgColor: "#14532d",
    link: "/our-work/kiwi",
  },
];
