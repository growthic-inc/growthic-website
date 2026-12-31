import React from "react";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/mockData";
import HeroBackground from "@/components/ui/HeroBackground";
import Eyebrow from "@/components/ui/Eyebrow";

export const metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Legal Terms of Use for Growthic (thegrowthic.com). Review our intellectual property, user representations, service rules, and governing law.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <article className="relative min-h-screen bg-surface text-ink pt-32 pb-24 overflow-hidden">
      <HeroBackground skyVariant="compact" />
      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="max-w-3xl space-y-10">
          <header className="space-y-3 border-b border-neutral-200 pb-8">
            <Eyebrow variant="pill" className="uppercase tracking-widest font-semibold text-xs">
              Legal &amp; Compliance
            </Eyebrow>
            <h1 className="text-style-h1-compact">
              Terms of Use
            </h1>
            <p className="text-sm text-ink-muted">
              Agreement to Our Legal Terms &middot; Governing Law: India
            </p>
            <p className="text-style-body pt-2">
              We are <strong>Growthic</strong> (&ldquo;Company,&rdquo; &ldquo;we,&rdquo;
              &ldquo;us,&rdquo; or &ldquo;our&rdquo;), a company registered in India at{" "}
              <strong>{siteConfig.address}</strong>.
              We operate{" "}
              <Link href="/" className="text-brand underline underline-offset-2 hover:text-brand-hover">
                https://thegrowthic.com/
              </Link>{" "}
              (the &ldquo;Site&rdquo;) and related products and services linking to these Legal
              Terms (collectively, the &ldquo;Services&rdquo;). By accessing the Services, you agree
              to be bound by these Legal Terms. The Services are intended for users who are at least
              18 years old.
            </p>
          </header>

          <div className="space-y-8 text-neutral-700 leading-relaxed text-[15px] sm:text-base">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">1. Our Services</h2>
              <p>
                The information provided when using the Services is not intended for distribution to
                or use by any person or entity in any jurisdiction or country where such distribution
                or use would be contrary to law or regulation or subject us to registration
                requirements within that jurisdiction. Those accessing the Services from other
                locations do so on their own initiative and remain responsible for compliance with
                local laws.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                2. Intellectual Property Rights
              </h2>
              <p>
                We are the owner or licensee of all intellectual property rights in our Services,
                including source code, databases, functionality, software, website designs, audio,
                video, text, photographs, case studies, graphics (&ldquo;Content&rdquo;), and
                trademarks, service marks, and logos (&ldquo;Marks&rdquo;). Content and Marks are
                protected by applicable copyright and trademark laws worldwide and are provided
                &ldquo;AS IS&rdquo; solely for your personal, non-commercial use or internal business
                evaluation.
              </p>
              <p>
                No part of the Services, Content, or Marks may be copied, reproduced, aggregated,
                republished, scraped, distributed, sold, or exploited for any commercial purpose
                without our express prior written permission. Requests may be sent to{" "}
                <a
                  href="mailto:contact@thegrowthic.com"
                  className="text-[#1a46ef] underline underline-offset-2"
                >
                  contact@thegrowthic.com
                </a>
                .
              </p>
              <p>
                By sending feedback, questions, ideas, or suggestions (&ldquo;Submissions&rdquo;)
                through the Services, you assign to us rights to use and share such feedback for any
                lawful purpose without compensation, and warrant that your Submissions do not
                violate third-party rights or constitute confidential information.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">3. User Representations</h2>
              <p>
                By using the Services, you represent and warrant that: (1) you have the legal
                capacity and agree to comply with these Legal Terms; (2) you are not a minor in the
                jurisdiction in which you reside; (3) you will not access the Services through
                automated or non-human means such as bots or scrapers outside standard search engine
                indexing; (4) you will not use the Services for any illegal or unauthorized purpose;
                and (5) your use of the Services will not violate any applicable law or regulation.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">4. Prohibited Activities</h2>
              <p>
                You may not access or use the Services for any commercial endeavor not expressly
                endorsed by Growthic. Specifically, you agree not to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Systematically retrieve data or Content to compile a collection, database, or
                  directory without written permission.
                </li>
                <li>
                  Circumvent, disable, or interfere with security-related features of the Services.
                </li>
                <li>
                  Launch unauthorized scripts, scrapers, data-mining tools, or automated queries.
                </li>
                <li>
                  Transmit viruses, spam, or disruptive code, or place an undue burden on the
                  Services or underlying networks.
                </li>
                <li>
                  Disparage, harass, impersonate another person, or collect user information to send
                  unsolicited communications.
                </li>
                <li>
                  Copy, reverse engineer, decompile, or adapt any software making up the Services.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                5. User Generated Contributions &amp; License
              </h2>
              <p>
                Where the Services permit submitting materials or feedback, you retain ownership of
                your contributions while confirming they do not infringe third-party rights or
                violate applicable laws. You grant Growthic the right to store and process submitted
                information in connection with evaluating or delivering Services, and understand that
                commercial service engagements require a separate signed agreement or Statement of
                Work.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                6. Services Management &amp; Privacy Policy
              </h2>
              <p>
                We reserve the right to monitor the Services for violations, restrict access, or
                remove burdensome content. By using the Services, you also agree to be bound by our{" "}
                <Link href="/privacy" className="text-[#1a46ef] underline underline-offset-2">
                  Privacy Policy
                </Link>
                . Our Services are hosted in India; by accessing the Services from outside India,
                you consent to the transfer and processing of your data in India.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                7. Term, Termination, Modifications &amp; Interruptions
              </h2>
              <p>
                These Legal Terms remain in effect while you use the Services. We reserve the right
                to deny access (including blocking specific IP addresses) or modify, suspend, or
                discontinue any part of the Services at any time without liability for downtime,
                maintenance, or corrections.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                8. Governing Law &amp; Dispute Resolution
              </h2>
              <p>
                These Legal Terms are governed by and construed following the laws of{" "}
                <strong>India</strong>. Both you and Growthic irrevocably consent that the courts of
                India shall have exclusive jurisdiction to resolve any dispute arising in connection
                with these Legal Terms.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                9. Corrections, Disclaimer, Liability &amp; Indemnification
              </h2>
              <p>
                We reserve the right to correct typographical errors or omissions on the Services at
                any time without prior notice. The Services are provided on an &ldquo;as-is&rdquo;
                and &ldquo;as-available&rdquo; basis without warranties of any kind to the fullest
                extent permitted by law. In no event will Growthic, its directors, employees, or
                agents be liable for indirect, consequential, incidental, or punitive damages arising
                from your use of the Services. You agree to defend, indemnify, and hold Growthic
                harmless against third-party claims arising out of your breach of these Legal Terms
                or misuse of the Services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                10. User Data, Electronic Communications &amp; Miscellaneous
              </h2>
              <p>
                Visiting the Services, sending emails, and submitting online forms constitute
                electronic communications, and you consent to electronic delivery of notices and
                agreements. Although we maintain routine backups, you are solely responsible for data
                you transmit. These Legal Terms and any posted policies constitute the entire
                agreement between you and Growthic. If any provision is held unenforceable, the
                remaining provisions remain in full force.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">11. Contact Us</h2>
              <p>
                In order to resolve a complaint regarding the Services or to receive further
                information regarding use of the Services, please contact us at:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-800">
                <li>
                  <strong>Entity:</strong> Growthic
                </li>
                <li>
                  <strong>Address:</strong> {siteConfig.address}, India
                </li>
                <li>
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:contact@thegrowthic.com"
                    className="text-[#1a46ef] underline underline-offset-2"
                  >
                    contact@thegrowthic.com
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
