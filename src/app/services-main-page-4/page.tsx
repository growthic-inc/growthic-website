import React from "react";
import type { Metadata } from "next";
import ServicesMainPageClient from "@/components/services/catalog/ServicesMainPageClient";

export const metadata: Metadata = {
  title: "Services | Growthic - A Full-Service Digital Innovation Partner",
  description:
    "Explore Growthic's specialized capabilities across authority building, digital presence, content engines, demand acceleration, and employer branding.",
};

export default function ServicesMainPage4() {
  return <ServicesMainPageClient />;
}
