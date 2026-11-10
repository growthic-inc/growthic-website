import React from "react";
import type { Metadata } from "next";
import AuthorityBuildingPageClient from "@/components/services/authority-building/AuthorityBuildingPageClient";

export const metadata: Metadata = {
  title: "Authority Building | Growthic Services",
  description:
    "We build you into the most recognized voice in your industry, through personal branding strategy, media placements, and long-form conversations that compound into trust.",
};

export default function AuthorityBuildingPage() {
  return <AuthorityBuildingPageClient />;
}
