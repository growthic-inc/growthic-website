export interface NavItem {
  label: string;
  href: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface ServiceLineRef {
  id: number;
  slug: string;
  name: string;
}

export interface ServiceShowcaseItem {
  id: number;
  slug: string;
  name: string;
  description?: string;
  pinnedIds: number[];
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: string;
  aeoSummary?: string;
  faqs?: FaqItem[];
}

export interface ServiceCaseStudyCard {
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  image: string;
  href: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  iconName: string;
  features?: string[];
}

export interface StatItem {
  value: string;
  label: string;
  subtext?: string;
}

export interface ApproachPillar {
  number: string;
  title: string;
  description: string;
  points?: string[];
}

export interface BeforeAfterItem {
  metric: string;
  before: string;
  after: string;
}

export interface ChartDataPoint {
  month: string;
  value: number;
  label?: string;
}

export interface PostScreenshotItem {
  title: string;
  image: string;
  metric?: string;
  bucket?: string;
  impressions?: string;
  comments?: string;
  reposts?: string;
  fit?: "cover" | "contain";
}

export interface TransformationStep {
  step?: string;
  title: string;
  description: string;
}

export interface PodcastEpisode {
  episode?: string;
  title: string;
  image: string;
  guest?: string;
}

export interface SocialComment {
  author: string;
  role: string;
  comment: string;
  avatar?: string;
  likes?: string;
}

export interface CaseStudyItem {
  id: string;
  slug: string;
  aliases?: string[];
  title: string;
  subtitle?: string;
  category: string;
  categories?: string[];
  serviceLines?: ServiceLineRef[];
  image: string;
  ourWorkImage?: string;
  homepageImage?: string;
  showOnHomepage?: boolean;
  homepageOrder?: number;
  isWordPressSource?: boolean;
  metrics: string;
  heroMetricLabel?: string;
  headline?: string;
  year?: string;
  clientName?: string;
  clientRole?: string;
  clientCompany?: string;
  clientAvatar?: string;
  companyLogo?: string;
  legacyStats?: StatItem[];
  quote?: string;
  challengeTitle?: string;
  challenge?: string;
  challengeStats?: StatItem[];
  solution?: string;
  objectiveTitle?: string;
  objectiveText?: string;
  objectiveBullets?: string[];
  approachTitle?: string;
  approachDescription?: string;
  approachPillars?: ApproachPillar[];
  postProofEyebrow?: string;
  postProofTitle?: string;
  postProofSubtitle?: string;
  postScreenshots?: PostScreenshotItem[];
  resultsStats?: StatItem[];
  chartData?: ChartDataPoint[];
  chartTitle?: string;
  chartSubtitle?: string;
  analyticsScreenshot?: string;
  beforeAfter?: BeforeAfterItem[];
  beforeAfterImage?: string;
  beforeAfterCaption?: string;
  transformationSteps?: TransformationStep[];
  speakingPhotos?: string[];
  speakingTitle?: string;
  speakingDescription?: string;
  podcastCovers?: PodcastEpisode[];
  podcastTitle?: string;
  podcastDescription?: string;
  socialComments?: SocialComment[];
  socialCommentsTitle?: string;
  socialCommentsDescription?: string;
  testimonialQuote?: string;
  testimonialAuthor?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: string;
  noindex?: boolean;
  content?: string;
  link?: string;
  bgColor?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar?: string;
  company?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  date: string;
  publishedAtIso?: string;
  readTime: string;
  category: string;
  categories?: string[];
  yoast?: any;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface CultureValue {
  title: string;
  description: string;
  icon: string;
}

export interface JobPosting {
  id: string;
  title: string;
  category: string;
  experience: string;
  badges: string[];
  link?: string;
  description?: string;
  datePosted?: string;
  validThrough?: string;
  employmentType?: string;
  jobTypeLabel?: string;
  location?: string;
  isRemote?: boolean;
  isExpired?: boolean;
}
