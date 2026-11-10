import React from "react";
import type { Metadata } from "next";
import EmployerBrandingPageClient from "@/components/services/employer-branding/EmployerBrandingPageClient";

export const metadata: Metadata = {
  title: "Employer Branding | Growthic Services",
  description:
    "We make your company a place top talent actively wants to join, using the same personal branding, video, and PR playbook that builds customer trust, pointed instead at the people you're hiring.",
};

export default function EmployerBrandingPage() {
  return <EmployerBrandingPageClient />;
}
