import React from "react";
import Link from "next/link";
import { teamMembersData } from "@/lib/mockData";
import { ArrowUpRight, Award, Globe, Users, Zap } from "lucide-react";

export const metadata = {
  title: "About Us",
  description: "Learn how Growthic engineers digital growth systems for modern leaders.",
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 bg-[#040409]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-[#bae64b]">
            Who We Are
          </span>
          <h1 className="mt-3 text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            We Replace Marketing Guesswork with Algorithmic Certainty.
          </h1>
          <p className="mt-6 text-lg text-zinc-400 leading-relaxed">
            Founded by veteran creators, motion artists, and growth engineers, Growthic bridges the gap between high-aesthetic brand design and aggressive commercial scale.
          </p>
        </div>

        {/* Numbers Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {[
            { value: "4+", label: "Years of Digital Innovation" },
            { value: "250+", label: "Growth Systems Deployed" },
            { value: "100M+", label: "Targeted Audience Views" },
            { value: "98.4%", label: "Client Retention Rate" },
          ].map((stat, i) => (
            <div key={i} className="p-8 rounded-3xl bg-white/[0.02] border border-white/[0.08]">
              <div className="text-4xl sm:text-5xl font-black text-white">{stat.value}</div>
              <div className="mt-2 text-xs font-mono uppercase tracking-wider text-zinc-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Mission Statement */}
        <div className="rounded-3xl p-10 sm:p-14 bg-gradient-to-r from-white/[0.04] to-white/[0.01] border border-white/[0.08] mb-24">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-mono uppercase text-[#2e5ef0]">Our Mission</span>
            <h2 className="text-2xl sm:text-4xl font-bold text-white leading-snug">
              To build category-defining media brands that empower tech founders to command unfair distribution.
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              In a world flooded by AI commodity text, differentiation belongs to creators and companies who pair bespoke taste with ruthless distribution architecture. That is the only moat left.
            </p>
          </div>
        </div>

        {/* Leadership Team */}
        <div className="mb-24">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#bae64b]">
              Leadership
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white">
              The Team Behind the Systems
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembersData.map((member, i) => (
              <div key={i} className="rounded-3xl p-6 bg-white/[0.02] border border-white/[0.08] group hover:border-white/[0.2] transition-colors">
                <div className="aspect-square rounded-2xl overflow-hidden mb-6 bg-zinc-800">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="text-xl font-bold text-white">{member.name}</h3>
                <p className="text-xs font-mono text-[#bae64b] mt-1">{member.role}</p>
                <p className="mt-3 text-sm text-zinc-400 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-wide hover:bg-zinc-200 transition-colors"
          >
            <span>Partner With Our Team</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
