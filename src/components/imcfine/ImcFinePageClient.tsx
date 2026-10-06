"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  AlertTriangle,
  Flame,
  ShieldAlert,
  Clock,
  CheckCircle2,
  ArrowRight,
  ArrowDown,
  Star,
  Loader2,
  Sparkles,
} from "lucide-react";
import ContactGridBackground from "@/components/contact/ContactGridBackground";

// Character rolling text animation
function RollingText({
  text,
  className = "",
  isHovered,
}: {
  text: string;
  className?: string;
  isHovered: boolean;
}) {
  const chars = Array.from(text);
  const duration = 0.35;

  return (
    <span className={`relative inline-flex overflow-hidden leading-[1.5em] select-none ${className}`}>
      <span className="inline-flex">
        {chars.map((char, i) => {
          const delay = (duration / Math.max(chars.length, 1)) * i * 0.4;
          return (
            <motion.span
              key={i}
              initial={{ y: "0%" }}
              animate={{ y: isHovered ? "-100%" : "0%" }}
              transition={{ duration: 0.32, delay, ease: [0.33, 1, 0.68, 1] }}
              className="inline-block relative"
            >
              <span className="inline-block">{char === " " ? "\u00A0" : char}</span>
              <span
                className="absolute top-full left-0 inline-block"
                aria-hidden="true"
              >
                {char === " " ? "\u00A0" : char}
              </span>
            </motion.span>
          );
        })}
      </span>
    </span>
  );
}

// Client brand SVG logos
const clientLogos = [
  { src: "/images/contact/logos/logo-1.svg", alt: "Client Logo 1" },
  { src: "/images/contact/logos/logo-2.svg", alt: "Client Logo 2" },
  { src: "/images/contact/logos/logo-3.svg", alt: "Client Logo 3" },
  { src: "/images/contact/logos/logo-4.svg", alt: "Client Logo 4" },
  { src: "/images/contact/logos/logo-5.svg", alt: "Client Logo 5" },
  { src: "/images/contact/logos/logo-6.svg", alt: "Client Logo 6" },
];

export default function ImcFinePageClient() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitHovered, setIsSubmitHovered] = useState(false);
  const [selectedOffence, setSelectedOffence] = useState("Invisible Branding");

  // FOMO live countdown timer (e.g. 14 minutes remaining)
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 35);
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  // Form State
  const [formData, setFormData] = useState({
    brandName: "",
    websiteUrl: "",
    fullName: "",
    workEmail: "",
    phone: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  const scrollToAppeal = () => {
    document.getElementById("appeal-form")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative w-full bg-white text-[#232323] overflow-x-hidden">
      {/* ================= 1. HERO: YOU'VE BEEN FINED FOR BAD MARKETING ================= */}
      {/* "Growth" (Navbar) comes first at the top, followed by Header, followed by the Alarming Element */}
      <section
        className="relative w-full pt-36 sm:pt-44 lg:pt-48 pb-20 sm:pb-28 overflow-hidden border-b border-neutral-100"
        style={{
          background:
            "linear-gradient(180deg, rgba(254, 226, 226, 0.45) 0%, rgba(224, 242, 254, 0.5) 50%, rgb(255, 255, 255) 100%)",
        }}
      >
        <ContactGridBackground dotColor="220, 38, 38" />

        <div className="relative z-10 max-w-[1100px] mx-auto px-4 sm:px-8 text-center flex flex-col items-center">
          {/* Header 1: Exact Headline from URL */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[32px] sm:text-5xl lg:text-[68px] font-medium tracking-[-0.04em] text-[#232323] leading-[1.15] max-w-4xl"
          >
            🚨 You’ve been fined for{" "}
            <span className="text-red-600 underline decoration-red-300 underline-offset-8">
              Bad Marketing.
            </span>
          </motion.h1>

          {/* Subtitle: Exact Subtitle from URL */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-5 sm:mt-6 text-base sm:text-xl lg:text-2xl text-[#1b1b1b]/70 font-medium tracking-[-0.03em] leading-relaxed max-w-2xl px-1 sm:px-0"
          >
            Every brand deserves visibility that works. This “fine” is your reminder to tune up your marketing.
          </motion.p>

          {/* ================= ALARMING ELEMENT (FOLLOWS HEADER) ================= */}
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 sm:mt-10 w-full max-w-2xl mx-auto rounded-2xl bg-gradient-to-r from-red-600 via-rose-600 to-red-600 p-[1.5px] shadow-[0_15px_45px_rgba(239,68,68,0.18)]"
          >
            <div className="bg-white rounded-[15px] p-4 sm:p-6 flex flex-col gap-4">
              {/* Top Bar: Citation ID & Live Countdown Timer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-red-100">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-left">
                  <span className="relative flex h-2.5 w-2.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-600" />
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-bold tracking-tight text-red-700 uppercase">
                    OFFICIAL CITATION #IMC&apos;26
                  </span>
                  <span className="hidden sm:inline text-neutral-300">·</span>
                  <span className="text-[11px] sm:text-xs font-semibold text-neutral-500 uppercase tracking-wide">
                    NOTICE OF MARKETING VIOLATION
                  </span>
                </div>

                {/* Urgency Live Countdown Timer */}
                <div className="flex items-center gap-1.5 font-mono text-xs sm:text-sm font-bold bg-red-50 text-red-700 px-3 py-1 rounded-full border border-red-200 shadow-sm w-fit self-start sm:self-auto">
                  <Clock className="w-3.5 h-3.5 text-red-600 animate-pulse shrink-0" />
                  <span>
                    Expires in {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
                  </span>
                </div>
              </div>

              {/* Bottom Row: Scarcity Callout & Action Button */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
                <div className="text-left w-full sm:w-auto">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-red-600">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Only 9 audit slots remaining for IMC&apos;26 attendees</span>
                  </div>
                  <p className="text-xs text-neutral-500 mt-1">
                    Appeal window is active. Free diagnostic prepared for IMC&apos;26.
                  </p>
                </div>

                <button
                  onClick={scrollToAppeal}
                  className="w-full sm:w-auto shrink-0 px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm tracking-tight transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group"
                >
                  <span>File Your Appeal &amp; Get Fix</span>
                  <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= 2. OFFENCE REPORT ❌ ================= */}
      <section className="relative w-full py-20 sm:py-28 bg-[#FAFAFA] overflow-hidden border-b border-neutral-100">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
          {/* Exact Header from URL */}
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wider text-red-600 bg-red-100/70 border border-red-200 uppercase mb-4">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>EVIDENCE FILE · INCIDENT REPORT</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.04em] text-[#232323] leading-tight">
              Offence Report ❌
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#1b1b1b]/65 font-medium tracking-tight leading-relaxed">
              Our field agents spotted a few suspicious signs - classic symptoms of neglected marketing ...
            </p>
          </div>

          {/* 3 Crime Dossier Cards (Exact Copy) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
            {/* OFFENCE 1 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ y: -6 }}
              className="p-7 sm:p-8 rounded-[24px] bg-white border-2 border-red-100 shadow-[0_10px_30px_rgba(239,68,68,0.06)] hover:border-red-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div className="absolute top-5 right-5 text-xs font-mono font-bold px-2.5 py-1 rounded bg-red-50 text-red-600 border border-red-200">
                VIOLATION 01
              </div>
              <div>
                <span className="text-4xl mb-4 block">👻</span>
                <h3 className="text-2xl font-semibold text-[#232323] tracking-[-0.03em] mb-3">
                  Invisible Branding
                </h3>
                <p className="text-base text-[#1b1b1b]/70 leading-relaxed font-normal">
                  Your product is solid, but no one knows about it. (We call this a “ghost presence.”)
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-mono text-red-500 font-semibold">
                <span>[FLAGGED: SEVERE]</span>
                <span className="text-neutral-400">STATUS: CITED</span>
              </div>
            </motion.div>

            {/* OFFENCE 2 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -6 }}
              className="p-7 sm:p-8 rounded-[24px] bg-white border-2 border-red-100 shadow-[0_10px_30px_rgba(239,68,68,0.06)] hover:border-red-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div className="absolute top-5 right-5 text-xs font-mono font-bold px-2.5 py-1 rounded bg-red-50 text-red-600 border border-red-200">
                VIOLATION 02
              </div>
              <div>
                <span className="text-4xl mb-4 block">💤</span>
                <h3 className="text-2xl font-semibold text-[#232323] tracking-[-0.03em] mb-3">
                  Content Overload
                </h3>
                <p className="text-base text-[#1b1b1b]/70 leading-relaxed font-normal">
                  You’re posting a lot, but not saying anything new.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-mono text-red-500 font-semibold">
                <span>[FLAGGED: FATIGUE]</span>
                <span className="text-neutral-400">STATUS: CITED</span>
              </div>
            </motion.div>

            {/* OFFENCE 3 */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -6 }}
              className="p-7 sm:p-8 rounded-[24px] bg-white border-2 border-red-100 shadow-[0_10px_30px_rgba(239,68,68,0.06)] hover:border-red-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div className="absolute top-5 right-5 text-xs font-mono font-bold px-2.5 py-1 rounded bg-red-50 text-red-600 border border-red-200">
                VIOLATION 03
              </div>
              <div>
                <span className="text-4xl mb-4 block">🕳️</span>
                <h3 className="text-2xl font-semibold text-[#232323] tracking-[-0.03em] mb-3">
                  Lead Leakage
                </h3>
                <p className="text-base text-[#1b1b1b]/70 leading-relaxed font-normal">
                  Great awareness. Weak follow through. Your funnel’s got more holes than a colander.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center justify-between text-xs font-mono text-red-500 font-semibold">
                <span>[FLAGGED: LEAKAGE]</span>
                <span className="text-neutral-400">STATUS: CITED</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= 3. CONTINUOUS TICKER ================= */}
      <div className="w-full bg-[#111111] text-white py-4 overflow-hidden select-none border-y border-neutral-800">
        <div
          className="flex items-center gap-14 shrink-0 w-max"
          style={{ animation: "marqueeOffences 20s linear infinite" }}
        >
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex items-center gap-14 text-sm sm:text-base font-mono font-bold uppercase tracking-wider text-neutral-300 shrink-0">
              <span className="text-red-400 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" /> Invisible Branding
              </span>
              <span>•</span>
              <span className="text-amber-300">Content Overload</span>
              <span>•</span>
              <span className="text-rose-400">Lead Leakage</span>
              <span>•</span>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 4. BRIDGE / WARNING STATEMENT (FOMO STATEMENT) ================= */}
      <section className="relative w-full py-16 sm:py-20 bg-neutral-900 text-white text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-6">
          <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold block mb-3">
            ⚠️ OFFICIAL NOTICE
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-medium tracking-tight text-white leading-snug">
            Every brand gets a few warnings. This one’s yours and we’re giving you a way to fix it.
          </h2>
          <button
            onClick={scrollToAppeal}
            className="mt-8 px-7 py-3 rounded-full bg-white text-black hover:bg-neutral-200 font-medium text-sm transition-all shadow-md hover:scale-105"
          >
            Claim Your Fix Below ➔
          </button>
        </div>
      </section>

      {/* ================= 5. THE CORE LEAD GEN CONVERSION / APPEAL FORM ================= */}
      <section
        id="appeal-form"
        className="relative w-full py-20 sm:py-32 bg-white overflow-hidden scroll-mt-14"
        style={{
          background:
            "linear-gradient(180deg, rgba(240, 249, 255, 0.6) 0%, rgb(255, 255, 255) 100%)",
        }}
      >
        <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-tight text-[#0066CC] bg-[#0099FF]/10 mb-4">
              <Flame className="w-3.5 h-3.5 text-[#0099FF]" />
              <span>CLAIM YOUR REMEDY</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-[-0.04em] text-[#232323] leading-tight">
              File your appeal &amp; get a 5-Minute Marketing Fix
            </h2>
            <p className="mt-4 text-base sm:text-xl text-[#1b1b1b]/70 font-medium tracking-tight leading-relaxed max-w-2xl">
              We’ll run a quick health check on your marketing, spot what’s working, what’s broken, and tell you one thing you can fix immediately.
            </p>
          </div>

          {/* Form Card (Lead Generation Container) */}
          <div className="max-w-2xl mx-auto rounded-[24px] sm:rounded-[28px] bg-white border-2 border-neutral-200/90 shadow-[0_25px_60px_rgba(0,0,0,0.08)] p-5 sm:p-8 md:p-11 relative overflow-hidden">
            {/* Urgency Callout Inside Form */}
            <div className="mb-6 pb-6 border-b border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-neutral-500 font-mono">
              <span className="flex items-center gap-2 text-red-600 font-bold">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-ping" />
                <span>LIMITED IMC&apos;26 ALLOCATION</span>
              </span>
              <span>SLOT #12 OF 20 CLAIMED</span>
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-12 text-center flex flex-col items-center gap-3"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#232323] tracking-tight">
                    Appeal Filed Successfully! 🚨
                  </h3>
                  <p className="text-neutral-600 max-w-md text-sm sm:text-base leading-relaxed">
                    Our field agents have received your marketing appeal. We are analyzing your presence and will reach out with your 5-Minute Marketing Fix within 48 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ brandName: "", websiteUrl: "", fullName: "", workEmail: "", phone: "" });
                    }}
                    className="mt-6 px-6 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-sm font-medium transition-colors"
                  >
                    File another appeal
                  </button>
                </motion.div>
              ) : (
                <form key="form" onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Exact Form Header from Screenshot */}
                  <div className="text-center sm:text-left mb-2">
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#232323] tracking-tight">
                      Free Marketing Audit
                    </h3>
                    <p className="text-sm sm:text-base text-[#1b1b1b]/65 mt-1 leading-relaxed">
                      Answer a few quick questions. We&apos;ll tell you how you can level up your marketing for free at IMC&apos;26.
                    </p>
                  </div>

                  {/* Offence Selection Pills */}
                  <div className="flex flex-col gap-2 pt-2">
                    <label className="text-[12px] font-semibold text-[#232323] uppercase tracking-wider">
                      Select Primary Marketing Offence to Fix:
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {["Invisible Branding", "Content Overload", "Lead Leakage"].map((off) => (
                        <button
                          key={off}
                          type="button"
                          onClick={() => setSelectedOffence(off)}
                          className={`px-3 py-2.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                            selectedOffence === off
                              ? "bg-red-50 border-red-500 text-red-700 shadow-sm"
                              : "bg-neutral-50/70 border-neutral-200 text-neutral-600 hover:bg-white"
                          }`}
                        >
                          {off}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Brand Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-medium text-[#232323] tracking-tight">
                      Company / Brand Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Acme Inc."
                      value={formData.brandName}
                      onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                      className="w-full px-4 py-3 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[16px] sm:text-[14px] font-medium border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  {/* Website */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-medium text-[#232323] tracking-tight">
                      Website / LinkedIn URL
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="https://yourcompany.com"
                      value={formData.websiteUrl}
                      onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                      className="w-full px-4 py-3 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[16px] sm:text-[14px] font-medium border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-medium text-[#232323] tracking-tight">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[16px] sm:text-[14px] font-medium border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  {/* Work Email */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-medium text-[#232323] tracking-tight">
                      Work Email (where we send your fix)
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@company.com"
                      value={formData.workEmail}
                      onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                      className="w-full px-4 py-3 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[16px] sm:text-[14px] font-medium border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[12px] font-medium text-[#232323] tracking-tight">
                      Phone / WhatsApp (Optional for onsite IMC&apos;26 meeting)
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[16px] sm:text-[14px] font-medium border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={loading}
                      onMouseEnter={() => setIsSubmitHovered(true)}
                      onMouseLeave={() => setIsSubmitHovered(false)}
                      className="w-full py-4 rounded-full bg-[#2E5EF0] hover:bg-[#1A46EF] text-white font-semibold text-base tracking-tight transition-all duration-300 shadow-md hover:shadow-xl hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin text-white" />
                      ) : (
                        <RollingText
                          text="Start Here"
                          isHovered={isSubmitHovered}
                          className="text-white"
                        />
                      )}
                    </button>
                    <p className="text-center text-xs text-neutral-400 mt-2 font-mono">
                      🔒 No spam. 100% free marketing diagnostic for IMC&apos;26.
                    </p>
                  </div>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ================= 6. TRUSTED BY 200+ BRANDS ================= */}
      <section className="relative w-full py-16 sm:py-20 bg-white overflow-hidden border-t border-neutral-100">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 text-center">
          <div className="flex items-center justify-center gap-1.5 text-[#FACC15] mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#FACC15] stroke-[#FACC15]" />
            ))}
          </div>
          {/* Exact Heading from URL */}
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#232323] mb-10">
            Trusted by 200+ brands
          </h2>

          {/* Logo Ticker */}
          <div
            className="relative w-full overflow-hidden opacity-75 select-none py-2"
            style={{
              maskImage:
                "linear-gradient(270deg, rgba(0,0,0,0) 0%, rgb(0, 0, 0) 15%, rgb(0, 0, 0) 50%, rgb(0, 0, 0) 85%, rgba(0, 0, 0, 0) 100%)",
              WebkitMaskImage:
                "linear-gradient(270deg, rgba(0,0,0,0) 0%, rgb(0, 0, 0) 15%, rgb(0, 0, 0) 50%, rgb(0, 0, 0) 85%, rgba(0, 0, 0, 0) 100%)",
            }}
          >
            <div
              className="flex items-center shrink-0 w-max hover:[animation-play-state:paused]"
              style={{
                animation: "marqueeImcLogos 24s linear infinite",
              }}
            >
              <div className="flex items-center gap-16 pr-16 shrink-0">
                {clientLogos.map((logo, idx) => (
                  <img
                    key={idx}
                    src={logo.src}
                    alt={logo.alt}
                    className="h-8 w-auto object-contain shrink-0 grayscale hover:grayscale-0 transition-opacity opacity-80 hover:opacity-100"
                  />
                ))}
              </div>
              <div className="flex items-center gap-16 pr-16 shrink-0" aria-hidden="true">
                {clientLogos.map((logo, idx) => (
                  <img
                    key={`clone-${idx}`}
                    src={logo.src}
                    alt={logo.alt}
                    className="h-8 w-auto object-contain shrink-0 grayscale hover:grayscale-0 transition-opacity opacity-80 hover:opacity-100"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7. FOOTER CTA SECTION (EXACT TEXT FROM URL) ================= */}
      <section className="relative w-full py-20 sm:py-28 bg-[#0A0D14] text-white overflow-hidden text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#0099FF] block mb-3">
            HELLO! WE&apos;RE LISTENING
          </span>
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-tight text-white mb-8">
            Let&apos;s talk about your project, your idea, your vision
          </h2>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#2E5EF0] hover:bg-[#1A46EF] text-white font-medium text-base transition-all shadow-lg hover:shadow-xl hover:scale-105 w-full sm:w-auto"
          >
            <span>Sounds Good? Let&apos;s connect</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <style jsx global>{`
        @keyframes marqueeOffences {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marqueeImcLogos {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
