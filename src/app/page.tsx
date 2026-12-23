import Hero from "@/components/Hero";
import GrowthShowcaseSection from "@/components/GrowthShowcaseSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import MarqueeBanner from "@/components/MarqueeBanner";
import ServicesSection from "@/components/ServicesSection";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import StructuredData from "@/components/seo/StructuredData";
import { faqsData } from "@/lib/mockData";
import { SHOW_FAQS } from "@/lib/features";
import { buildPageMetadata, getHomeJsonLd } from "@/lib/seo";
import { getHomepageCaseStudies, getFaqs, getTestimonials } from "@/lib/wordpress";

export const metadata = buildPageMetadata({
  title: "Growthic | Brand, Content & Demand Systems for Category Leaders",
  description:
    "Growthic engineers founder authority, content engines, brand architecture, and demand acceleration systems that turn expertise into measurable pipeline.",
  path: "/",
});

export default async function HomePage() {
  const [homepageCaseStudies, testimonials, faqs] = await Promise.all([
    getHomepageCaseStudies(),
    getTestimonials(),
    getFaqs(),
  ]);

  const schemaFaqs = SHOW_FAQS ? (faqs.length > 0 ? faqs : faqsData) : [];

  return (
    <>
      <StructuredData data={getHomeJsonLd(schemaFaqs)} />
      <Hero />
      <GrowthShowcaseSection />
      <WhyChooseUs />
      <MarqueeBanner />
      <ServicesSection />
      <CaseStudies items={homepageCaseStudies} />
      <Testimonials items={testimonials} />
      {SHOW_FAQS && <FaqAccordion items={faqs} />}
      <CtaBanner />
    </>
  );
}
