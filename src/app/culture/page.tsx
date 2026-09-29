import React from "react";
import Link from "next/link";
import { cultureValuesData } from "@/lib/mockData";
import { Sparkles, MessageSquare, Target, Cpu, ArrowUpRight, HeartHandshake } from "lucide-react";

export const metadata = {
  title: "Culture & Values",
  description: "Explore our culture, values, and how we operate at Growthic.",
};

const iconMap: Record<string, any> = {
  Sparkles,
  MessageSquare,
  Target,
  Cpu,
};

export default function CulturePage() {
  return (
    <div className="pt-32 pb-24 bg-[#040409]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-[#bae64b]">
            Culture & Values
          </span>
          <h1 className="mt-3 text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            Built for Autonomy, Craftsmanship, and Raw Curiosity.
          </h1>
          <p className="mt-6 text-lg text-zinc-400 leading-relaxed">
            We don't believe in micromanagement, corporate theater, or bureaucracy. We hire obsessive craftspeople and give them the freedom to do the defining work of their careers.
          </p>
        </div>

        {/* Core Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {cultureValuesData.map((val, idx) => {
            const Icon = iconMap[val.icon] || Sparkles;
            return (
              <div
                key={idx}
                className="p-8 sm:p-10 rounded-3xl bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.18] transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#bae64b] mb-6">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">{val.title}</h3>
                <p className="text-base text-zinc-400 leading-relaxed">{val.description}</p>
              </div>
            );
          })}
        </div>

        {/* How We Work */}
        <div className="rounded-3xl p-10 sm:p-14 bg-[#070810] border border-white/[0.08] mb-24">
          <span className="text-xs font-mono uppercase text-[#bae64b]">The Operating System</span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-black text-white mb-8">
            How We Work Together
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <span className="text-xs font-mono text-[#2e5ef0]">01 / ASYNC BY DEFAULT</span>
              <h4 className="text-lg font-bold text-white">Fewer Meetings, Deep Work</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                We default to documented Notion roadmaps and Loom recordings over endless video calls. Deep uninterrupted focus produces our best creative output.
              </p>
            </div>
            <div className="space-y-3">
              <span className="text-xs font-mono text-[#2e5ef0]">02 / HIGH AGENCY</span>
              <h4 className="text-lg font-bold text-white">Own the Outcome</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Every team member has total authority over their domain. If you see something that can be improved, you don't wait for permission—you test and execute.
              </p>
            </div>
            <div className="space-y-3">
              <span className="text-xs font-mono text-[#2e5ef0]">03 / BLAMELESS POST-MORTEMS</span>
              <h4 className="text-lg font-bold text-white">Learn at Machine Speed</h4>
              <p className="text-sm text-zinc-400 leading-relaxed">
                When an experiment underperforms, we analyze the analytics without finger-pointing, extract the lesson, update the system, and iterate.
              </p>
            </div>
          </div>
        </div>

        {/* Join Us Banner */}
        <div className="text-center p-12 rounded-3xl bg-white/[0.02] border border-white/[0.08]">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">Want to build the future of growth with us?</h3>
          <p className="mt-3 text-zinc-400 text-sm max-w-lg mx-auto">
            We are always scouting for top 1% video editors, growth engineers, and creative strategists worldwide.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-wide hover:bg-zinc-200 transition-colors"
            >
              <span>View Open Roles</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
