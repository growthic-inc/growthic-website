import React from "react";
import ContactSection from "@/components/contact/ContactSection";
import CtaBanner from "@/components/CtaBanner";
import StructuredData from "@/components/seo/StructuredData";
import { buildPageMetadata, getWebPageJsonLd } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Growthic",
  description:
    "Share your company goals and requirements. Our team reviews your positioning and responds within 48 hours.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      <StructuredData
        data={getWebPageJsonLd({
          path: "/contact",
          type: "ContactPage",
          name: "Contact Growthic",
          description:
            "Share your company goals and requirements. Our team reviews your positioning and responds within 48 hours.",
        })}
      />
      {/* 1. Contact Hero & Interactive 2-Column Form */}
      <ContactSection />

      {/* 2. Site-wide Animated Fluid Shader CTA Banner */}
      <CtaBanner />
    </div>
  );
}
