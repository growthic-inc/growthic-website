import React from "react";
import type { Metadata } from "next";
import DigitalPresencePageClient from "@/components/services/digital-presence/DigitalPresencePageClient";

export const metadata: Metadata = {
  title: "Digital Presence | Growthic Services",
  description:
    "We build a digital home that converts a stranger's first impression into trust within seconds, fast, credible, and built to rank. This is the foundation every other solution sends its traffic back to.",
};

export default function DigitalPresencePage() {
  return <DigitalPresencePageClient />;
}
