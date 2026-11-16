import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Growthic Privacy Policy. Learn how we handle your personal data, communication preferences, and inquiry submissions.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <article className="min-h-screen bg-white text-[#121218] pt-28 pb-20 px-6 sm:px-12">
      <div className="max-w-3xl mx-auto space-y-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#1a46ef] font-semibold">
            Legal & Compliance
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-black mt-2">
            Privacy Policy
          </h1>
          <p className="text-sm text-neutral-500 mt-2">
            Last Updated: November 2026
          </p>
        </div>

        <div className="prose prose-neutral max-w-none text-neutral-700 space-y-6 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-neutral-900">1. Information We Collect</h2>
            <p>
              When you submit an inquiry through our contact form or apply for a position via our career portal, we collect personal information you choose to provide. This typically includes your full name, work email address, phone number, company name, project goals, and resume details.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-neutral-900">2. How We Use Your Information</h2>
            <p>
              We use the information collected solely to respond to your inquiries, schedule scoping calls, deliver brand architecture and distribution services, process job applications, and provide relevant market insights. We do not sell or rent your personal data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-neutral-900">3. Analytics and Cookies</h2>
            <p>
              Our website uses privacy-conscious analytics tools (such as Google Analytics 4) to monitor general site traffic, page performance, and visitor interactions. These tools aggregate anonymous data to help us improve user experience and site speed.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-neutral-900">4. Data Security</h2>
            <p>
              We maintain industry-standard security safeguards to protect your personal information against unauthorized access, loss, or misuse. Transmission of information via forms on this website is encrypted using modern TLS (HTTPS) protocols.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-neutral-900">5. Contact Information</h2>
            <p>
              If you have any questions or requests regarding your data, you may reach out to our team directly:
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
