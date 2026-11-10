"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white pt-6 pb-12 text-[#575757]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Row: Brand Lockup on Left, 3 Navigation Columns on Right */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16">
          {/* Left Brand Area */}
          <div className="max-w-[360px] space-y-4">
            {/* GROWTHIC Logo */}
            <Link href="/" className="inline-block">
              <img
                src="https://framerusercontent.com/images/ewah885Iwp9KrSwdjheEHOKx9M.png?width=241&height=53"
                alt="GROWTHIC"
                className="h-[28px] w-auto object-contain"
                loading="eager"
              />
            </Link>

            {/* Description */}
            <p className="text-[14px] text-[#505156] leading-[1.65]">
              <strong className="text-black font-bold">Lorem Ipsum</strong> is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry&apos;s standard dummy text
            </p>

            {/* 3 Circular Social Media Buttons (X, Facebook, Instagram) */}
            <div className="pt-2 flex items-center gap-3">
              {/* X (formerly Twitter) */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-9 h-9 rounded-full border border-[#f0f0f0] bg-white flex items-center justify-center text-[#040409] hover:border-black/30 hover:scale-105 active:scale-95 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-[#f0f0f0] bg-white flex items-center justify-center text-[#040409] hover:border-black/30 hover:scale-105 active:scale-95 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-[#f0f0f0] bg-white flex items-center justify-center text-[#040409] hover:border-black/30 hover:scale-105 active:scale-95 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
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
              <p className="text-[14px] font-semibold text-neutral-900 mb-4 tracking-tight">
                Solutions
              </p>
              <ul className="space-y-2 text-[14px]">
                <li>
                  <Link href="/services/authority-building" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    Authority Building
                  </Link>
                </li>
                <li>
                  <Link href="/services/digital-presence" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    Digital Presence
                  </Link>
                </li>
                <li>
                  <Link href="/services/content-engine" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    Content Engine
                  </Link>
                </li>
                <li>
                  <Link href="/services/demand-acceleration" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    Demand Acceleration
                  </Link>
                </li>
                <li>
                  <Link href="/services/employer-branding" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    Employer Branding
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <p className="text-[14px] font-semibold text-neutral-900 mb-4 tracking-tight">
                Resources
              </p>
              <ul className="space-y-2 text-[14px]">
                <li>
                  <Link href="/case-studies" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    Case Studies &amp; Work
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    Insights &amp; Articles
                  </Link>
                </li>
                <li>
                  <Link href="/services#faqs" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    Frequently Asked Questions
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="text-[14px] font-semibold text-neutral-900 mb-4 tracking-tight">
                Company
              </p>
              <ul className="space-y-2 text-[14px]">
                <li>
                  <Link href="/about" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    About Growthic
                  </Link>
                </li>
                <li>
                  <Link href="/career" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    Careers &amp; Openings
                  </Link>
                </li>
                <li>
                  <Link href="/team-and-culture" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
                    Team &amp; Culture
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-[#040409] font-normal hover:text-[#0051ff] transition-colors py-0.5 block">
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
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] sm:text-[14px] text-[#040409]">
          <p className="font-normal text-[#040409]">
            All rights reserved &copy; 2026 Growthic, Inc.
          </p>

          <div className="flex items-center gap-6 sm:gap-8">
            <Link href="/" className="text-[#040409] hover:text-[#0051ff] transition-colors font-normal">
              Terms &amp; Service
            </Link>
            <Link href="/" className="text-[#040409] hover:text-[#0051ff] transition-colors font-normal">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
