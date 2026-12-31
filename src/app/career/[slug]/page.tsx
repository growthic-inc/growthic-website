import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, MapPin, Briefcase, Clock, Sparkles } from "lucide-react";
import { getJobOpenings, getJobBySlug } from "@/lib/wordpress";
import JobApplicationForm from "@/components/career/JobApplicationForm";
import CtaBanner from "@/components/CtaBanner";
import StructuredData from "@/components/seo/StructuredData";
import { buildPageMetadata, getJobPostingJsonLd } from "@/lib/seo";
import ArticleBody from "@/components/ui/ArticleBody";
import { sanitizeRichHtml } from "@/lib/sanitizeHtml";
import HeroBackground from "@/components/ui/HeroBackground";
import Eyebrow from "@/components/ui/Eyebrow";

export async function generateStaticParams() {
  const jobs = await getJobOpenings();
  return jobs.map((j) => ({ slug: j.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const job = await getJobBySlug(resolvedParams.slug);

  if (!job) {
    return {
      title: "Job Position | Careers",
    };
  }

  return buildPageMetadata({
    title: `${job.title} | Careers`,
    description: `Explore and apply for the ${job.title} position at Growthic. Join our high-agency growth, content, and brand engineering team.`,
    path: `/career/${resolvedParams.slug}`,
    noindex: job.isExpired,
  });
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const job = await getJobBySlug(resolvedParams.slug);

  if (!job) {
    notFound();
  }

  const jobDescriptionText = job.description
    ? job.description.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
    : [job.title, job.category, job.experience].filter(Boolean).join(" — ");

  const jobPostingJsonLd = !job.isExpired
    ? getJobPostingJsonLd({
        id: resolvedParams.slug,
        title: job.title,
        description: jobDescriptionText,
        category: job.category,
        datePosted: job.datePosted,
        validThrough: job.validThrough,
        employmentType: job.employmentType,
        location: job.location,
        isRemote: job.isRemote,
      })
    : null;

  return (
    <div className="bg-[#fafafa] min-h-screen text-[#111111]">
      {jobPostingJsonLd && <StructuredData data={jobPostingJsonLd} />}
      {/* Top Banner / Sky Atmosphere */}
      <section className="relative w-full pt-28 sm:pt-36 pb-12 sm:pb-16 bg-surface border-b border-black/[0.06] overflow-hidden">
        <HeroBackground skyVariant="compact" />
        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-10">
          {/* Back Navigation */}
          <Link
            href="/career#current-openings"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-ink-muted hover:text-brand transition-colors mb-6 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Back to All Openings</span>
          </Link>

          {/* Job Header */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Eyebrow variant="pill">
                <Sparkles className="w-3 h-3" />
                {job.category}
              </Eyebrow>
              {job.badges.map((badge, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-3 py-1 rounded-full text-xs font-normal border border-black/10 bg-white text-neutral-700"
                >
                  {badge}
                </span>
              ))}
            </div>

            <h1 className="text-style-h1-compact">
              {job.title}
            </h1>

            {/* Quick Meta Pills (rendered strictly from verified job fields) */}
            {(job.experience || job.location || job.jobTypeLabel || job.isExpired) && (
              <div className="flex flex-wrap items-center gap-5 text-xs sm:text-sm text-neutral-500 pt-2">
                {job.experience && (
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-neutral-400" />
                    <span>Experience: {job.experience}</span>
                  </div>
                )}
                {job.location && (
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-neutral-400" />
                    <span>Location: {job.location}</span>
                  </div>
                )}
                {job.jobTypeLabel && (
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-neutral-400" />
                    <span>Job Type: {job.jobTypeLabel}</span>
                  </div>
                )}
                {job.isExpired && (
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-neutral-200 text-neutral-700">
                    Position Closed
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content & Application Section */}
      <section className="w-full py-12 sm:py-16">
        <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
          {job.isExpired ? (
            <div className="bg-white border border-black/[0.06] rounded-2xl p-8 sm:p-10 text-center max-w-2xl mx-auto shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
              <h2 className="text-2xl font-semibold text-neutral-900">
                This position has closed
              </h2>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 leading-relaxed">
                We are no longer accepting applications for {job.title}. Browse our current openings to find active roles on the team.
              </p>
              <Link
                href="/career#current-openings"
                className="mt-6 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#2E5EF0] text-white text-sm font-medium hover:bg-[#1a46ef] transition-colors"
              >
                View Open Positions
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Left Column: Job Description & Overview */}
              <div className="lg:col-span-7 bg-white border border-black/[0.06] rounded-2xl p-6 sm:p-10 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
                {job.description ? (
                  <ArticleBody html={sanitizeRichHtml(job.description)} variant="job" />
                ) : (
                  <div className="space-y-6 text-[#222222]">
                    <div>
                      <h3 className="text-xl font-semibold mb-2">About the Role</h3>
                      <p className="text-neutral-600 leading-relaxed">
                        We are looking for a creative, forward-thinking specialist to join our core growth team. In this position, you will work closely with founders, designers, and growth engineers to build category-defining assets for top tier brands.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Key Responsibilities</h3>
                      <ul className="list-disc pl-5 text-neutral-600 space-y-1.5 leading-relaxed">
                        <li>Collaborate directly with cross-functional creative teams.</li>
                        <li>Execute high-converting digital campaigns and performance systems.</li>
                        <li>Iterate rapidly based on analytics, feedback, and performance metrics.</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">What We Offer</h3>
                      <ul className="list-disc pl-5 text-neutral-600 space-y-1.5 leading-relaxed">
                        <li>Competitive compensation &amp; performance bonuses.</li>
                        <li>Flexible working setup &amp; creator-friendly environment.</li>
                        <li>Direct ownership of ambitious, high-impact growth projects.</li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Sticky Application Form */}
              <div className="lg:col-span-5 sticky top-24">
                <JobApplicationForm job={job} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Global CTA Banner */}
      <CtaBanner />
    </div>
  );
}
