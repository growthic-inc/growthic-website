import React from "react";
import Link from "next/link";
import { getServices } from "@/lib/wordpress";
import { ArrowUpRight, CheckCircle2, Sparkles, Compass, Palette, UserCheck, TrendingUp } from "lucide-react";

export const metadata = {
  title: "Services",
  description: "Explore our full suite of digital growth systems, video engines, and branding frameworks.",
};

const iconMap: Record<string, any> = {
  Compass,
  Palette,
  UserCheck,
  TrendingUp,
};

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <div className="pt-32 pb-24 bg-[#040409]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-20">
          <span className="text-xs font-mono uppercase tracking-widest text-[#bae64b]">
            Our Capabilities
          </span>
          <h1 className="mt-3 text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            Specialized Growth Systems for High-Growth Tech.
          </h1>
          <p className="mt-6 text-lg text-zinc-400 leading-relaxed">
            We don't sell vanity social posts. We build modular, repeatable engines that turn attention into enterprise pipeline and brand equity.
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-12 mb-24">
          {services.map((service) => {
            const Icon = iconMap[service.iconName] || TrendingUp;
            return (
              <div
                key={service.id}
                className="p-8 sm:p-12 rounded-3xl bg-white/[0.02] border border-white/[0.08] hover:border-white/[0.2] transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-zinc-500 uppercase">{service.number}</span>
                      <span className="w-1 h-1 rounded-full bg-[#bae64b]" />
                      <span className="text-xs font-mono text-[#bae64b] uppercase">Turnkey Solution</span>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center text-[#bae64b]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-white">{service.title}</h2>
                    <p className="text-sm font-mono text-zinc-400">{service.tagline}</p>
                    <p className="text-sm text-zinc-400 leading-relaxed">{service.description}</p>
                    <div className="pt-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-xs font-semibold uppercase tracking-wider hover:bg-zinc-200 transition-colors"
                      >
                        <span>Deep Dive Blueprint</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-2 rounded-2xl bg-white/[0.02] p-8 border border-white/[0.04]">
                    <h3 className="text-sm font-mono uppercase text-zinc-400 mb-6">What We Deliver</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {service.features?.map((f, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-[#bae64b] shrink-0 mt-0.5" />
                          <span className="text-sm text-zinc-300 leading-normal">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center p-12 rounded-3xl bg-gradient-to-r from-white/[0.04] to-white/[0.01] border border-white/[0.08]">
          <h3 className="text-3xl font-bold text-white">Need a customized hybrid retainer?</h3>
          <p className="mt-3 text-zinc-400 text-sm max-w-lg mx-auto">
            We frequently combine Brand & Strategy with high-cadence Video Production to fit bespoke company phases.
          </p>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-wide hover:bg-zinc-200 transition-colors"
            >
              <span>Schedule Custom Scoping</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
