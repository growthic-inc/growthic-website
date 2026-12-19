import {
  realCaseStudiesData,
  realCaseStudyCategories,
  RealCaseStudyCategory,
} from "./caseStudiesRealData";

export type CaseStudyCategory = RealCaseStudyCategory;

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

export const caseStudyCategories: CaseStudyCategory[] = realCaseStudyCategories;

export const caseStudyProjects: CaseStudyProject[] = realCaseStudiesData.map((cs) => ({
  id: cs.id,
  title: cs.clientCompany === cs.clientName || !cs.clientName ? cs.clientCompany || cs.title : cs.clientName,
  slug: cs.slug,
  tagline: cs.headline || cs.subtitle || "Growth Case Study",
  category: (cs.category as CaseStudyCategory) || "Personal Branding",
  categories: (cs.categories as CaseStudyCategory[]) || ["Personal Branding"],
  image: cs.image,
  link: `/case-studies/${cs.slug}`,
  client: cs.clientCompany || cs.clientName,
  year: cs.year || "2026",
  highlight: cs.metrics,
  description: cs.subtitle || cs.headline,
}));
