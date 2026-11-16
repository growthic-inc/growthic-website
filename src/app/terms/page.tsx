import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Growthic Terms of Service. Review the conditions governing website use, intellectual property, and service engagement.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="min-h-screen bg-white text-[#121218] pt-28 pb-20 px-6 sm:px-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#1a46ef] font-semibold">
            Legal & Compliance
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-black mt-2">
            Terms of Service
          </h1>
          <p className="text-sm text-neutral-500 mt-2">
            Last Updated: November 2026
          </p>
        </div>

        <div className="prose prose-neutral max-w-none text-neutral-700 space-y-6 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-neutral-900">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the Growthic website (thegrowthic.com), you acknowledge and agree to abide by these Terms of Service. If you do not agree to these terms, please refrain from using the site.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-neutral-900">2. Intellectual Property Rights</h2>
            <p>
              All proprietary content, brand assets, custom interactive visual shaders, copy, case studies, graphics, and code on this site are the intellectual property of Growthic, Inc. Unauthorized copying, scraping, or reproduction of these materials without prior written consent is strictly prohibited.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-neutral-900">3. Service Inquiries and Proposals</h2>
            <p>
              Information submitted via our contact and scoping forms does not constitute a formal contractual engagement. Contractual agreements for brand architecture, authority building, video production, or distribution services are established through dedicated Statements of Work (SOWs) signed by both parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-neutral-900">4. Limitation of Liability</h2>
            <p>
              While Growthic strives to ensure that all information on this website is accurate and up to date, we provide this site on an "as is" and "as available" basis without warranties of any kind.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-neutral-900">5. Governing Law and Inquiries</h2>
            <p>
              These Terms of Service are governed by applicable local and international commercial law. For legal or commercial inquiries, contact our legal counsel:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-800">
              <li>Email: contact@thegrowthic.com</li>
              <li>Address: B-1/630, 2nd Floor, Above Maruti Suzuki Showroom, Janakpuri, Delhi - 110089</li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
