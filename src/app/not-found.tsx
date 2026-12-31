import React from "react";
import { ArrowLeft } from "lucide-react";
import HeroBackground from "@/components/ui/HeroBackground";
import Eyebrow from "@/components/ui/Eyebrow";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page Not Found",
  description: "The page you are looking for does not exist or has been moved.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="relative min-h-screen bg-surface text-ink flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center overflow-hidden">
      <HeroBackground skyVariant="standard" />

      <div className="relative z-10 max-w-md space-y-6 flex flex-col items-center">
        <Eyebrow variant="pill" className="uppercase tracking-wider font-semibold text-xs">
          404 Error
        </Eyebrow>

        <h1 className="text-style-h1-compact">
          Lost in distribution?
        </h1>

        <p className="text-style-body-lg">
          The page you are looking for has moved, been archived, or does not exist. Let us get you back on track.
        </p>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href="/" variant="primary">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>

          <Button href="/services" variant="secondary">
            Explore Services
          </Button>
        </div>
      </div>
    </section>
  );
}
