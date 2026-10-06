import React from "react";
import type { Metadata } from "next";
import ImcFinePageClient from "@/components/imcfine/ImcFinePageClient";

export const metadata: Metadata = {
  title: "🚨 You've Been Fined for Bad Marketing | File Your Appeal - Growthic",
  description:
    "Every brand deserves visibility that works. File your appeal and get a 5-Minute Marketing Fix at IMC'26.",
};

export default function ImcFinePage() {
  return <ImcFinePageClient />;
}
