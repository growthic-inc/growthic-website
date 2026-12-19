"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ServicesGrid() {
  const services = [
    {
      number: "01",
      title: "Brand & Strategy",
      slug: "brand-strategy",
      desc: "We manage your social platforms with strategic content, consistent branding, and audience-focused campaigns that drive growth.",
    },
    {
      number: "02",
      title: "Content & Design",
      slug: "content-design",
      desc: "We craft engaging visuals, videos, and stories that capture attention and turn viewers into loyal followers.",
    },
    {
      number: "03",
      title: "Personal Branding",
      slug: "personal-branding",
      desc: "We use targeted strategies and campaigns to increase reach, generate leads, and help your brand grow faster.",
    },
    {
      number: "04",
      title: "Social & Organic Growth",
      slug: "social-organic-growth",
      desc: "Predictable algorithmic distribution, community building, and viral acquisition loops that compound over time.",
    },
  ];

  return (
    <section className="py-24 bg-white border-t border-neutral-100" id="services">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[8px] border-b-neutral-800" />
              <span className="text-sm font-medium text-[#575757]">Our Services</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium text-[#171717] tracking-tight font-geist max-w-2xl">
              Everything Your Brand Needs to Grow on Social Media
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 text-xs font-semibold uppercase tracking-wider text-neutral-900 hover:bg-neutral-50 transition-colors"
          >
            <span>Learn More</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((s) => (
            <div
              key={s.number}
              className="p-8 sm:p-10 rounded-3xl bg-[#f7f7f7] border border-[#ededed] hover:border-neutral-300 transition-colors flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono text-neutral-500">{s.number}</span>
                <h3 className="mt-3 text-2xl font-bold text-[#171717]">{s.title}</h3>
                <p className="mt-3 text-sm text-[#575757] leading-relaxed">{s.desc}</p>
              </div>
              <div className="pt-6 mt-6 border-t border-neutral-200 flex items-center justify-between">
                <span className="text-xs font-mono text-neutral-400">Full Execution</span>
                <Link
                  href={`/services/${s.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:text-[#2200ff]"
                >
                  <span>Explore</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
