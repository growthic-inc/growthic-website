import React from "react";
import type { Metadata } from "next";
import DemandAccelerationPageClient from "@/components/services/demand-acceleration/DemandAccelerationPageClient";

export const metadata: Metadata = {
  title: "Demand Acceleration | Growthic Services",
  description:
    "For businesses that need pipeline now, not eventually. We convert attention into measurable demand through performance campaigns, OTT/TV placements, and outdoor advertising backed by creative built to perform.",
};

export default function DemandAccelerationPage() {
  return <DemandAccelerationPageClient />;
}
