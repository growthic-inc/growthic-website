import React from "react";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Refund Policy",
  description:
    "Refund and Cancellation Policy for Growthic (thegrowthic.com) retainer, consulting, and creative production engagements.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <article className="min-h-screen bg-white text-[#121218] pt-32 pb-24">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="max-w-3xl space-y-10">
          <header className="space-y-3 border-b border-neutral-200 pb-8">
            <span className="text-xs uppercase tracking-widest text-[#1a46ef] font-semibold">
              Legal &amp; Compliance
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-black">
              Refund Policy
            </h1>
            <p className="text-sm text-neutral-500">
              Applies to Growthic Services &middot; Governing Law: India
            </p>
            <p className="text-base text-neutral-700 leading-relaxed pt-2">
              This Refund Policy outlines how cancellations, billing adjustments, and refund requests
              are handled for services delivered by <strong>Growthic</strong> (
              <Link href="/" className="text-[#1a46ef] underline underline-offset-2">
                thegrowthic.com
              </Link>
              ). All formal commercial engagements are primarily governed by the executed Statement
              of Work (SOW) or Master Services Agreement signed with each client.
            </p>
          </header>

          <div className="space-y-8 text-neutral-700 leading-relaxed text-[15px] sm:text-base">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                1. Retainer &amp; Service Milestones
              </h2>
              <p>
                Because Growthic allocates dedicated strategy, editorial, design, video, and
                distribution capacity upfront upon engagement onboarding, fees paid for completed
                milestones, delivered creative cycles, or active billing periods are non-refundable
                once production or consulting work has commenced.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                2. Cancellations Before Work Begins
              </h2>
              <p>
                If a client cancels a confirmed engagement in writing prior to kickoff, resource
                allocation, or discovery execution, any unutilized advance fee (net of payment
                gateway or third-party processing costs) may be refunded or credited at Growthic&apos;s
                discretion unless specified otherwise in the signed agreement.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                3. Duplicate Charges &amp; Billing Errors
              </h2>
              <p>
                In the event of an accidental duplicate payment or demonstrable invoicing error,
                please notify us within 7 business days at{" "}
                <a
                  href="mailto:contact@thegrowthic.com"
                  className="text-[#1a46ef] underline underline-offset-2"
                >
                  contact@thegrowthic.com
                </a>{" "}
                with transaction details. Verified overpayments will be refunded to the original
                payment method within 7–14 business days.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">
                4. Third-Party Media &amp; Ad Spend
              </h2>
              <p>
                Direct ad spend, third-party SaaS subscriptions, domain/hosting purchases, or media
                placements paid to external platforms are strictly subject to the respective
                platform&apos;s refund rules and cannot be refunded by Growthic once disbursed.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-neutral-900">5. Contact for Billing Support</h2>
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
                  <strong>Address:</strong> 2nd Floor, 630, B1 Rd, Block B1, Janakpuri, New Delhi,
                  Delhi 110058, India
                </li>
              </ul>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
