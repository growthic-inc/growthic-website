"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, ArrowLeft, Loader2, Sparkles, AlertTriangle } from "lucide-react";
import ContactGridBackground from "@/components/contact/ContactGridBackground";

// Reusable character-by-character Rolling Text animation matching Framer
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

// Spring transition matching other pages
const springVariants = {
  hidden: { opacity: 0.001, y: 50 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      duration: 0.8,
      bounce: 0.1,
      delay,
    },
  }),
};

export default function ImcFineHero() {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [loading, setLoading] = useState(false);
  const [isBtnHovered, setIsBtnHovered] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    brandName: "",
    websiteUrl: "",
    selectedSymptom: "Invisible Branding",
    fullName: "",
    workEmail: "",
    phoneNumber: "",
  });

  const symptoms = [
    {
      id: "invisible",
      label: "Invisible Branding",
      desc: "Our tech/product is world-class, but nobody knows who we are.",
      icon: "👻",
    },
    {
      id: "jargon",
      label: "Corporate Jargon",
      desc: "Our messaging feels generic and fails to convert high-ticket buyers.",
      icon: "💤",
    },
    {
      id: "distribution",
      label: "Zero Distribution",
      desc: "We make content or decks, but they vanish into the algorithmic void.",
      icon: "📉",
    },
    {
      id: "founder",
      label: "Founder Bottleneck",
      desc: "Marketing is stuck on the founder with zero automated compounding.",
      icon: "⏱️",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep(5);
    }, 700);
  };

  const progressPercent = step === 1 ? 0 : step === 2 ? 33 : step === 3 ? 66 : 100;

  return (
    <section
      className="relative w-full pt-32 sm:pt-40 pb-20 sm:pb-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(79, 208, 255, 0.5) 0%, rgba(186, 223, 255, 0.74) 48.56%, rgb(255, 255, 255) 100%)",
      }}
    >
      {/* Interactive Canvas Dot-Matrix Grid with Mouse Proximity Tracking */}
      <ContactGridBackground />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8">
        {/* Header Content */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          {/* Badge */}
          <motion.div
            variants={springVariants}
            initial="hidden"
            animate="visible"
            custom={0.2}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-tight text-[#0066CC] bg-[#0099FF]/[0.1] border border-[#0099FF]/20 select-none mb-6 shadow-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#0099FF] animate-pulse" />
            <span>🚨 IMC&apos;26 SPECIAL · MARKETING VIOLATION NOTICE</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={springVariants}
            initial="hidden"
            animate="visible"
            custom={0.3}
            className="text-4xl sm:text-5xl lg:text-[58px] font-medium tracking-[-0.04em] text-[#232323] leading-[1.18]"
          >
            File your appeal &amp; get a{" "}
            <span className="text-[#1a46ef] font-semibold">5-Minute Marketing Fix</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={springVariants}
            initial="hidden"
            animate="visible"
            custom={0.4}
            className="mt-5 text-base sm:text-[19px] font-medium text-[#1b1b1b]/70 tracking-[-0.03em] leading-[1.6] max-w-2xl"
          >
            We&apos;ll run a quick health check on your marketing, spot what&apos;s working, what&apos;s broken, and tell you one thing you can fix immediately.
          </motion.p>
        </div>

        {/* ================= INTERACTIVE AUDIT FORM CARD ================= */}
        <motion.div
          variants={springVariants}
          initial="hidden"
          animate="visible"
          custom={0.5}
          className="mt-12 sm:mt-14 max-w-2xl mx-auto"
        >
          <div className="w-full rounded-[24px] bg-white/75 backdrop-blur-md border border-white/80 shadow-[0_20px_60px_rgba(0,0,0,0.07)] p-6 sm:p-10 relative overflow-hidden">
            {/* Top Bar with Step indicator */}
            {step < 5 && (
              <div className="flex items-center justify-between text-xs font-medium text-[#1b1b1b]/50 tracking-tight pb-6 border-b border-neutral-100">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#0099FF]" />
                  <span>Free Marketing Health Audit</span>
                </span>
                <span>{step === 1 ? "Overview" : `Step ${step - 1} of 3`}</span>
              </div>
            )}

            <AnimatePresence mode="wait">
              {/* STEP 1: WELCOME SCREEN */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="py-6 sm:py-8 text-center flex flex-col items-center"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#0099FF]/10 text-[#0099FF] flex items-center justify-center mb-5">
                    <AlertTriangle className="w-7 h-7 text-[#0099FF]" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#232323] tracking-[-0.03em]">
                    Free Marketing Audit
                  </h3>
                  <p className="mt-3 text-sm sm:text-base text-[#1b1b1b]/65 max-w-md leading-relaxed tracking-tight">
                    Answer a few quick questions. We&apos;ll tell you how you can level up your marketing for free at IMC&apos;26.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    onMouseEnter={() => setIsBtnHovered(true)}
                    onMouseLeave={() => setIsBtnHovered(false)}
                    className="mt-8 px-9 py-3.5 rounded-full bg-[#2E5EF0] hover:bg-[#1A46EF] text-[#F5F5F5] font-medium text-[15px] tracking-[-0.03em] transition-all duration-300 shadow-md hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] flex items-center gap-2 group"
                  >
                    <RollingText
                      text="Start Here"
                      isHovered={isBtnHovered}
                      className="text-[#F5F5F5]"
                    />
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                  <span className="mt-3 text-xs text-neutral-400 font-mono">Takes under 60 seconds</span>
                </motion.div>
              )}

              {/* STEP 2: BRAND & WEBSITE */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="py-6"
                >
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#232323] tracking-[-0.03em]">
                    1. Tell us about your business
                  </h3>
                  <p className="mt-1 text-sm text-[#1b1b1b]/60 leading-relaxed">
                    Our marketing doctors will evaluate your digital touchpoints.
                  </p>

                  <div className="mt-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-medium text-[#232323] tracking-[-0.04em]">
                        Company / Brand Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Acme Technologies"
                        value={formData.brandName}
                        onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                        className="w-full px-4 py-3 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[14px] font-medium tracking-tight border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-medium text-[#232323] tracking-[-0.04em]">
                        Website or LinkedIn URL
                      </label>
                      <input
                        type="text"
                        placeholder="https://yourbrand.com or linkedin.com/company/..."
                        value={formData.websiteUrl}
                        onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                        className="w-full px-4 py-3 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[14px] font-medium tracking-tight border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="px-6 py-2.5 rounded-full bg-[#2E5EF0] hover:bg-[#1A46EF] text-[#F5F5F5] font-medium text-[14px] tracking-tight transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-2 group"
                    >
                      <span>Diagnose Symptoms</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: SYMPTOM SELECTION */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="py-6"
                >
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#232323] tracking-[-0.03em]">
                    2. What crime are you guilty of?
                  </h3>
                  <p className="mt-1 text-sm text-[#1b1b1b]/60 leading-relaxed">
                    Select your biggest marketing symptom so we can prescribe the exact fix.
                  </p>

                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {symptoms.map((sym) => {
                      const isSelected = formData.selectedSymptom === sym.label;
                      return (
                        <button
                          key={sym.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, selectedSymptom: sym.label })}
                          className={`p-4 rounded-[16px] text-left border transition-all duration-200 flex flex-col justify-between ${
                            isSelected
                              ? "bg-[#0099FF]/[0.08] border-[#0099FF] shadow-sm ring-1 ring-[#0099FF]"
                              : "bg-white/60 border-neutral-200/80 hover:border-neutral-300 hover:bg-white"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xl">{sym.icon}</span>
                            <div
                              className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                                isSelected ? "border-[#0099FF] bg-[#0099FF]" : "border-neutral-300"
                              }`}
                            >
                              {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </div>
                          </div>
                          <span className="text-[15px] font-semibold text-[#232323] tracking-tight">
                            {sym.label}
                          </span>
                          <span className="text-xs text-[#1b1b1b]/60 mt-1 leading-snug">
                            {sym.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => setStep(4)}
                      className="px-6 py-2.5 rounded-full bg-[#2E5EF0] hover:bg-[#1A46EF] text-[#F5F5F5] font-medium text-[14px] tracking-tight transition-all duration-300 shadow-sm hover:shadow-md flex items-center gap-2 group"
                    >
                      <span>Final Step</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* STEP 4: CONTACT & CLAIM FIX */}
              {step === 4 && (
                <motion.form
                  key="step-4"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="py-6"
                >
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#232323] tracking-[-0.03em]">
                    3. Where should we send your fix?
                  </h3>
                  <p className="mt-1 text-sm text-[#1b1b1b]/60 leading-relaxed">
                    We&apos;ll send your personalized audit and invite you to our 1-on-1 review at IMC&apos;26.
                  </p>

                  <div className="mt-6 flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-medium text-[#232323] tracking-[-0.04em]">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Founder or Marketing Lead"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full px-4 py-3 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[14px] font-medium tracking-tight border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-medium text-[#232323] tracking-[-0.04em]">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@company.com"
                        value={formData.workEmail}
                        onChange={(e) => setFormData({ ...formData, workEmail: e.target.value })}
                        className="w-full px-4 py-3 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[14px] font-medium tracking-tight border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-medium text-[#232323] tracking-[-0.04em]">
                        Phone / WhatsApp (Optional for IMC&apos;26 onsite meeting)
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phoneNumber}
                        onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                        className="w-full px-4 py-3 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[14px] font-medium tracking-tight border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-7 py-3 rounded-full bg-[#2E5EF0] hover:bg-[#1A46EF] text-[#F5F5F5] font-medium text-[14px] tracking-tight transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin text-white" />
                      ) : (
                        <span>File Appeal &amp; Get Fix ➔</span>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}

              {/* STEP 5: SUCCESS STATE */}
              {step === 5 && (
                <motion.div
                  key="step-5"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", duration: 0.6, bounce: 0.15 }}
                  className="py-10 text-center flex flex-col items-center gap-3"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-1">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-[#232323] tracking-tight">
                    Appeal Filed Successfully! 🚨
                  </h3>
                  <p className="text-neutral-600 max-w-md text-sm sm:text-base leading-relaxed">
                    Our field strategists have registered your audit request for <strong>{formData.brandName || "your brand"}</strong>. We&apos;ll prepare your 5-minute diagnosis and connect within 48 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(1);
                      setFormData({
                        brandName: "",
                        websiteUrl: "",
                        selectedSymptom: "Invisible Branding",
                        fullName: "",
                        workEmail: "",
                        phoneNumber: "",
                      });
                    }}
                    className="mt-5 px-6 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-sm font-medium transition-colors"
                  >
                    File another appeal
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Progress Bar */}
            {step < 5 && (
              <div className="mt-4 pt-4 border-t border-neutral-100/80">
                <div className="w-full h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#0099FF] rounded-full"
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.35, ease: "easeInOut" }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] text-neutral-400 mt-2">
                  <span>{progressPercent}% completed</span>
                  <span>Powered by Growthic Audit Systems</span>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
