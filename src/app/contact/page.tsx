import React from "react";
import ContactSection from "@/components/contact/ContactSection";
import CtaBanner from "@/components/CtaBanner";

export const metadata = {
  title: "Contact Us",
  description:
    "Share your requirements here, and we'll get in touch with you in 48 hours or less – that's a promise!",
};

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* 1. Contact Hero & Interactive 2-Column Form */}
      <ContactSection />

      {/* 2. Site-wide Animated Fluid Shader CTA Banner */}
      <CtaBanner />
    </div>
  );
}
