import React from "react";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/mockData";
import HeroBackground from "@/components/ui/HeroBackground";
import Eyebrow from "@/components/ui/Eyebrow";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Notice for Growthic (thegrowthic.com). Learn how we collect, process, store, and protect your personal information.",
  path: "/privacy",
});

export default function PrivacyPage() {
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
              Privacy Notice
            </h1>
            <p className="text-sm text-ink-muted">
              Last updated: 13/08/2025
            </p>
            <p className="text-style-body pt-2">
              This Privacy Notice for <strong>Growthic</strong> (&ldquo;we,&rdquo;
              &ldquo;us,&rdquo; or &ldquo;our&rdquo;) describes how and why we might access,
              collect, store, use, and/or share (&ldquo;process&rdquo;) your personal information
              when you use our services (&ldquo;Services&rdquo;), including visiting{" "}
              <Link href="/" className="text-brand underline underline-offset-2 hover:text-brand-hover">
                https://thegrowthic.com
              </Link>{" "}
              or engaging with us on marketing, content, branding, and consulting workflows. If you
              do not agree with our policies and practices, please do not use our Services.
            </p>
          </header>

          {/* Summary of Key Points */}
          <section className="rounded-2xl bg-[#F8FAFF] border border-[#E3ECFF] p-6 sm:p-7 space-y-3">
            <h2 className="text-lg font-bold text-neutral-900">Summary of Key Points</h2>
            <ul className="list-disc pl-5 space-y-2 text-sm text-neutral-700 leading-relaxed">
              <li>
                <strong>Personal information processed:</strong> Details you voluntarily disclose
                when contacting us, applying for roles, or engaging our Services (such as name,
                email address, phone number, company details, and project context).
              </li>
              <li>
                <strong>Sensitive personal information:</strong> We do not process sensitive
                personal information (such as racial or ethnic origins, sexual orientation, or
                religious beliefs).
              </li>
              <li>
                <strong>Third-party sources:</strong> We may receive limited business or profile
                context from public databases, marketing partners, and social media platforms.
              </li>
              <li>
                <strong>Legal basis &amp; purpose:</strong> We process information only with a valid
                legal reason to provide, improve, and administer our Services, communicate with you,
                maintain security and fraud prevention, and comply with law.
              </li>
              <li>
                <strong>Your rights:</strong> Depending on your jurisdiction, you may request
                access to, correction of, or deletion of your personal data, or withdraw consent by
                contacting{" "}
                <a
                  href="mailto:contact@thegrowthic.com"
                  className="text-[#1a46ef] underline underline-offset-2"
                >
                  contact@thegrowthic.com
                </a>
                .
              </li>
            </ul>
          </section>

          <div className="space-y-8 text-neutral-700 leading-relaxed text-[15px] sm:text-base">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                1. What Information Do We Collect?
              </h2>
              <h3 className="text-base font-semibold text-neutral-900">
                Personal information you disclose to us
              </h3>
              <p>
                We collect personal information that you voluntarily provide to us when you
                express an interest in obtaining information about us or our products and Services,
                submit a scoping inquiry, apply through our careers portal, or otherwise contact us.
                We do not process sensitive information. All personal information you provide must
                be true, complete, and accurate, and you must notify us of any changes to such
                information.
              </p>
              <h3 className="text-base font-semibold text-neutral-900 pt-1">
                Information automatically collected
              </h3>
              <p>
                We automatically collect certain technical information when you visit, use, or
                navigate the Services. This information does not reveal your specific identity (like
                your name or contact information) but may include device and usage data such as your
                IP address, browser and device characteristics, operating system, language
                preferences, referring URLs, country, location, and how and when you use our
                Services. This data is used primarily to maintain security, site operation, and
                internal analytics.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                2. How Do We Process Your Information?
              </h2>
              <p>
                We process your information to provide, improve, and administer our Services,
                respond to client and candidate communications, maintain platform security and fraud
                prevention, comply with applicable legal obligations, and, where permitted with your
                consent, share relevant updates. We do not sell your personal information.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                3. When and With Whom Do We Share Your Personal Information?
              </h2>
              <p>We may share personal information only in specific situations, including:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Business Transfers:</strong> In connection with, or during negotiations of,
                  any merger, sale of company assets, financing, or acquisition of all or a portion
                  of our business.
                </li>
                <li>
                  <strong>Affiliates:</strong> With our affiliates, parent company, subsidiaries, or
                  joint venture partners under common control, whom we require to honor this Privacy
                  Notice.
                </li>
                <li>
                  <strong>Business Partners &amp; Service Providers:</strong> With trusted partners
                  (such as hosting, analytics, CRM, and communication providers) strictly to offer
                  and deliver requested Services.
                </li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                4. Do We Use Cookies and Other Tracking Technologies?
              </h2>
              <p>
                We may use cookies and similar tracking technologies (such as web beacons and
                pixels) to gather information when you interact with our Services. Some technologies
                help maintain security, prevent errors, save preferences, and support core site
                functionality. We also permit analytics and advertising partners to measure performance
                and understand visitor engagement across our Services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                5. How Do We Handle Your Social Logins?
              </h2>
              <p>
                If you choose to register or interact with any feature using third-party social
                media accounts (such as Facebook or X), we may receive profile information made
                available by that provider (such as name, email address, and profile image). We use
                such information solely for the purposes described in this Privacy Notice and do not
                control independent processing by your social media provider.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                6. Is Your Information Transferred Internationally?
              </h2>
              <p>
                Our Services are hosted and operated primarily in India. Depending on your location,
                your information may be transferred to, stored, and processed in India and other
                jurisdictions where our facilities or trusted service providers operate. If you are
                a resident of the EEA, UK, or Switzerland, we take necessary measures to protect
                your personal information in accordance with this Privacy Notice and applicable law.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                7. How Long Do We Keep Your Information?
              </h2>
              <p>
                We retain personal information only for as long as necessary to fulfill the purposes
                outlined in this Privacy Notice, unless a longer retention period is required or
                permitted by law (such as tax, accounting, or statutory compliance). When we have no
                ongoing legitimate business need to process your personal information, we delete or
                anonymize it, or securely isolate it from further processing until deletion is
                possible.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                8. Do We Collect Information From Minors?
              </h2>
              <p>
                We do not knowingly collect, solicit data from, or market to children under 18 years
                of age, nor do we knowingly sell such personal information. By using the Services,
                you represent that you are at least 18 years old. If we learn that personal
                information from users under 18 has been collected, we will promptly take
                reasonable measures to delete such data from our records.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                9. What Are Your Privacy Rights?
              </h2>
              <p>
                Depending on your country or state of residence, you may request access to personal
                information we collect from you, details about how it is processed, correction of
                inaccuracies, deletion of personal data, or withdrawal of consent at any time.
                Withdrawing consent does not affect the lawfulness of prior processing or processing
                conducted under other lawful bases.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                10. Controls for Do-Not-Track Features
              </h2>
              <p>
                Most web browsers and mobile operating systems include a Do-Not-Track
                (&ldquo;DNT&rdquo;) signal. Because no uniform industry standard for recognizing
                DNT signals has been finalized, we do not currently respond to DNT browser signals.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                11. Do We Make Updates to This Notice?
              </h2>
              <p>
                Yes. We may update this Privacy Notice from time to time to stay compliant with
                relevant laws and operational practices. The updated version will be indicated by an
                updated date at the top of this page.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                12. Contact, Review, Update, or Delete Your Data
              </h2>
              <p>
                To ask questions about this Privacy Notice or request to review, update, or delete
                personal data we collect from you, please contact us:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-800">
                <li>
                  <strong>Entity:</strong> Growthic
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
                <li>
                  <strong>Address:</strong> {siteConfig.address}, India
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
