"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    service: "Brand & Strategy",
    budget: "$5,000 - $15,000/mo",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 bg-[#040409]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left Column: Context */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#bae64b]">
                Let's Talk
              </span>
              <h1 className="mt-3 text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
                Let's Engineer Your Growth Moat.
              </h1>
              <p className="mt-4 text-base sm:text-lg text-zinc-400 leading-relaxed">
                Whether you are launching a product, scaling a YouTube channel, or building executive personal branding, we are ready to architect the system.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08]">
                <Mail className="w-5 h-5 text-[#bae64b]" />
                <div>
                  <span className="text-xs text-zinc-500 font-mono block">Direct Inquiries</span>
                  <span className="text-sm font-semibold text-white">hello@growthic.com</span>
                </div>
              </div>
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08]">
                <MapPin className="w-5 h-5 text-[#bae64b]" />
                <div>
                  <span className="text-xs text-zinc-500 font-mono block">Global Studios</span>
                  <span className="text-sm font-semibold text-white">San Francisco • New York • Remote</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
              <span className="text-xs font-mono uppercase text-[#2e5ef0]">Expected Response SLA</span>
              <p className="mt-2 text-sm text-zinc-300">
                We review inbound applications daily. Qualified partner requests receive a detailed audit and loom preview within 24 business hours.
              </p>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="rounded-3xl p-8 sm:p-12 bg-white/[0.02] border border-white/[0.08] backdrop-blur-xl">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-[#bae64b]/20 border border-[#bae64b] flex items-center justify-center mx-auto text-[#bae64b]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Received</h3>
                <p className="text-zinc-400 text-sm max-w-sm mx-auto">
                  Thank you! Our growth team has received your application. We will review your materials and reach out shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-white/[0.08] text-white text-xs font-mono uppercase hover:bg-white/[0.15] transition-colors"
                >
                  Send another inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-[#bae64b]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                      Work Email
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-[#bae64b]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Tech"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-[#bae64b]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                      Primary Goal
                    </label>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0c0d16] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#bae64b]"
                    >
                      <option value="Brand & Strategy">Brand & Strategy</option>
                      <option value="Content & Design">Content & Design (YouTube)</option>
                      <option value="Personal Branding">Personal Branding</option>
                      <option value="Social & Organic Growth">Social & Organic Growth</option>
                      <option value="Full Growth Retainer">Full Growth Retainer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                      Monthly Retainer Range
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0c0d16] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#bae64b]"
                    >
                      <option value="$5,000 - $10,000/mo">$5,000 - $10,000 / mo</option>
                      <option value="$10,000 - $25,000/mo">$10,000 - $25,000 / mo</option>
                      <option value="$25,000+/mo">$25,000+ / mo</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                    Project Context & Objectives
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your audience, current distribution bottlenecks, and target milestones..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-white placeholder-zinc-600 text-sm focus:outline-none focus:border-[#bae64b]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-white text-black font-semibold text-sm uppercase tracking-wide hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 shadow-xl shadow-white/10"
                >
                  <span>Submit Inquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
