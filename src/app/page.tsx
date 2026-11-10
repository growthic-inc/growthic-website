import Hero from "@/components/Hero";
import GrowthShowcaseSection from "@/components/GrowthShowcaseSection";
import RealPerformanceMetrics from "@/components/RealPerformanceMetrics";
import WhyChooseUs from "@/components/WhyChooseUs";
import MarqueeBanner from "@/components/MarqueeBanner";
import ServicesSection from "@/components/ServicesSection";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import FaqAccordion from "@/components/FaqAccordion";
import CtaBanner from "@/components/CtaBanner";
import { getCaseStudies, getTestimonials } from "@/lib/wordpress";

export default async function HomePage() {
  const [caseStudies, testimonials] = await Promise.all([
    getCaseStudies(),
    getTestimonials(),
  ]);

  return (
    <>
      <Hero />
      <GrowthShowcaseSection />
      <RealPerformanceMetrics />
      <WhyChooseUs />
      <MarqueeBanner />
      <ServicesSection />
      <CaseStudies items={caseStudies} />
      <Testimonials items={testimonials} />
      <FaqAccordion />
      <CtaBanner />
    </>
  );
}
