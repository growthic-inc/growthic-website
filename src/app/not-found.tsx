import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Page Not Found | Growthic",
  description: "The page you are looking for does not exist or has been moved.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white text-[#111111] flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center">
      <div className="max-w-md space-y-6">
        <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider text-[#1a46ef] bg-[#1a46ef]/10">
          404 Error
        </span>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-neutral-950 font-sans">
          Lost in distribution?
        </h1>

        <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
          The page you are looking for has moved, been archived, or does not exist. Let us get you back on track.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[48px] rounded-full bg-[#1a46ef] hover:bg-blue-600 text-white font-medium text-[15px] sm:text-base transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center px-7 py-3.5 min-h-[48px] rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-medium text-[15px] sm:text-base transition-colors"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </div>
  );
}
