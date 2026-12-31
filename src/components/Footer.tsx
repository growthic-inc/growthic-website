"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/mockData";

export default function Footer() {
  return (
    <footer className="bg-white pt-6 pb-12 text-[#575757]">
      <div className="w-full px-5 sm:px-10">
        <div className="max-w-[1200px] mx-auto">
        {/* Main Content Row: Brand Lockup on Left, 3 Navigation Columns on Right */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16">
          {/* Left Brand Area */}
          <div className="max-w-[360px] space-y-4">
            {/* GROWTHIC Logo */}
            <Link href="/" className="inline-block">
              <Image
                src="/images/brand/growthic-logo.png"
                alt="GROWTHIC"
                width={150}
                height={34}
                sizes="150px"
                className="h-[34px] w-auto object-contain"
              />
            </Link>

            {/* Description */}
            <p className="text-[15.5px] text-[#505156] leading-[1.65]">
              <strong className="text-black font-bold">Growthic</strong> works with founders, executives, and growing teams to build clear positioning, consistent content, and steady inbound demand.
            </p>

            {/* Office Address */}
            <p className="text-[14px] text-[#505156] leading-[1.55]">
              {siteConfig.address}
            </p>

            {/* Circular Social Media Buttons (LinkedIn, X, Instagram) */}
            <div className="pt-2 flex items-center gap-3">
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/company/thegrowthic/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-11 h-11 rounded-full border border-[#f0f0f0] bg-white flex items-center justify-center text-[#040409] hover:border-black/30 hover:scale-105 active:scale-95 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>

              {/* X (formerly Twitter) */}
              <a
                href="https://x.com/thegrowthic"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-11 h-11 rounded-full border border-[#f0f0f0] bg-white flex items-center justify-center text-[#040409] hover:border-black/30 hover:scale-105 active:scale-95 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com/thegrowthic"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-11 h-11 rounded-full border border-[#f0f0f0] bg-white flex items-center justify-center text-[#040409] hover:border-black/30 hover:scale-105 active:scale-95 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-none stroke-current stroke-[1.8] stroke-linecap-round stroke-linejoin-round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Navigation Columns */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 sm:gap-16 lg:gap-20">
            {/* Solutions */}
            <div>
              <p className="text-[15.5px] font-semibold text-neutral-900 mb-4 tracking-tight">
                Solutions
              </p>
              <ul className="space-y-1 text-[15.5px]">
                <li>
                  <Link href="/services/authority-building" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Authority Building
                  </Link>
                </li>
                <li>
                  <Link href="/services/digital-presence" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Digital Presence
                  </Link>
                </li>
                <li>
                  <Link href="/services/content-engine" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Content Engine
                  </Link>
                </li>
                <li>
                  <Link href="/services/demand-acceleration" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Demand Acceleration
                  </Link>
                </li>
                <li>
                  <Link href="/services/employer-branding" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Employer Branding
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <p className="text-[15.5px] font-semibold text-neutral-900 mb-4 tracking-tight">
                Resources
              </p>
              <ul className="space-y-1 text-[15.5px]">
                <li>
                  <Link href="/our-work" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Our Work
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Insights &amp; Articles
                  </Link>
                </li>
                {/* Hidden while FAQs are disabled
                <li>
                  <Link href="/services#faq-section" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Frequently Asked Questions
                  </Link>
                </li>
                */}
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="text-[15.5px] font-semibold text-neutral-900 mb-4 tracking-tight">
                Company
              </p>
              <ul className="space-y-1 text-[15.5px]">
                <li>
                  <Link href="/about" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    About Growthic
                  </Link>
                </li>
                <li>
                  <Link href="/career" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Careers &amp; Openings
                  </Link>
                </li>
                <li>
                  <Link href="/team-and-culture" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Team &amp; Culture
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-1.5 block">
                    Scoping &amp; Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Full-width Divider Line */}
        <div className="w-full border-t border-[#ededed] mt-16 pt-6" />

        {/* Bottom Bar: Copyright on Left, Legal Links and Made in Framer on Right */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[14.5px] sm:text-[15.5px] text-[#040409]">
          <p className="font-normal text-[#040409]">
            All rights reserved &copy; 2027 Growthic.
          </p>

          <div className="flex flex-wrap items-center gap-6 sm:gap-8">
            <Link href="/terms" className="text-[#040409] hover:text-[#0051ff] transition-colors font-normal py-2 inline-block">
              Terms of Use
            </Link>
            <Link href="/privacy" className="text-[#040409] hover:text-[#0051ff] transition-colors font-normal py-2 inline-block">
              Privacy Policy
            </Link>
            <Link href="/refund-policy" className="text-[#040409] hover:text-[#0051ff] transition-colors font-normal py-2 inline-block">
              Refund Policy
            </Link>
          </div>
        </div>
        </div>
      </div>
    </footer>
  );
}
