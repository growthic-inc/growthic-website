"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Star, CheckCircle2, Loader2 } from "lucide-react";
import ContactGridBackground from "./ContactGridBackground";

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

// Client avatar assets
const clientAvatars = [
  { src: "/images/contact/avatars/avatar-1.png", alt: "Client 1" },
  { src: "/images/contact/avatars/avatar-2.png", alt: "Client 2" },
  { src: "/images/contact/avatars/avatar-3.png", alt: "Client 3" },
  { src: "/images/contact/avatars/avatar-4.jpg", alt: "Client 4" },
  { src: "/images/contact/avatars/avatar-5.jpg", alt: "Client 5" },
];

// Client brand SVG logos extracted directly from Framer
const clientLogos = [
  { src: "/images/contact/logos/logo-1.svg", alt: "Client Logo 1" },
  { src: "/images/contact/logos/logo-2.svg", alt: "Client Logo 2" },
  { src: "/images/contact/logos/logo-3.svg", alt: "Client Logo 3" },
  { src: "/images/contact/logos/logo-4.svg", alt: "Client Logo 4" },
  { src: "/images/contact/logos/logo-5.svg", alt: "Client Logo 5" },
  { src: "/images/contact/logos/logo-6.svg", alt: "Client Logo 6" },
];

// Exact spring transition parameters extracted from Framer
const springVariants = {
  hidden: { opacity: 0.001, y: 100 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      duration: 0.9,
      bounce: 0.1,
      delay,
    },
  }),
};

export default function ContactSection() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isBookHovered, setIsBookHovered] = useState(false);
  const [isSubmitHovered, setIsSubmitHovered] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
    } catch (err) {
      console.warn("Contact form submit notice:", err);
    } finally {
      setLoading(false);
      setSubmitted(true);
    }
  };

  return (
    <section
      className="relative w-full pt-32 sm:pt-40 pb-20 sm:pb-28 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(79, 208, 255, 0.5) 0%, rgba(186, 223, 255, 0.74) 48.56%, rgb(255, 255, 255) 100%)",
      }}
    >
      {/* Interactive Canvas Dot-Matrix Grid with Mouse Proximity Effect matching Framer Dots_1 */}
      <ContactGridBackground />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-8">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-14">
          {/* ================= LEFT COLUMN (STICKY) ================= */}
          <div className="w-full lg:w-1/2 flex flex-col items-start gap-7 lg:sticky lg:top-[120px]">
            {/* 1. Pill Tag (delay 0.3s) */}
            <motion.div
              variants={springVariants}
              initial="hidden"
              animate="visible"
              custom={0.3}
              className="inline-flex items-center px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium tracking-tight text-[#0099FF] bg-[#0099FF]/[0.08] select-none"
            >
              Let&apos;s get started
            </motion.div>

            {/* 2. Headline <h2> (delay 0.4s) */}
            <motion.h1
              variants={springVariants}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="text-4xl sm:text-5xl lg:text-[48px] font-medium tracking-[-0.04em] text-[#232323] leading-[1.3]"
            >
              Lorem ipsum is simply
              <br />
              dummy text of printing
              <br />
              industry
            </motion.h1>

            {/* 3. Subtitle <p> (delay 0.5s) */}
            <motion.p
              variants={springVariants}
              initial="hidden"
              animate="visible"
              custom={0.5}
              className="text-base sm:text-[18px] font-medium text-[#1b1b1b]/60 tracking-[-0.04em] leading-[1.6] max-w-lg"
            >
              Share your requirements here, and we&apos;ll get in touch with you in 48 hours or less – that&apos;s a promise!
            </motion.p>

            {/* 4. Trust Badges & Ticker */}
            <div className="w-full flex flex-col gap-6 pt-1">
              {/* Happy Clients Badge (delay 0.6s) */}
              <motion.div
                variants={springVariants}
                initial="hidden"
                animate="visible"
                custom={0.6}
                className="flex items-center gap-4"
              >
                {/* 5 Stacked Avatars */}
                <div className="flex items-center -space-x-2.5">
                  {clientAvatars.map((avatar, idx) => (
                    <motion.img
                      key={idx}
                      whileHover={{ scale: 1.15, zIndex: 10 }}
                      transition={{ duration: 0.2 }}
                      src={avatar.src}
                      alt={avatar.alt}
                      className="w-8 h-8 rounded-full border-2 border-[#F5F5F5] object-cover shadow-sm bg-neutral-100 transition-transform"
                    />
                  ))}
                </div>

                {/* Stars + Rating Text */}
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center gap-1 text-[#FACC15]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FACC15] stroke-[#FACC15]" />
                    ))}
                  </div>
                  <span className="text-sm font-medium tracking-[-0.04em] text-[#232323]">
                    200+ Happy clients
                  </span>
                </div>
              </motion.div>

              {/* Client Logos Infinite Ticker (delay 0.7s) */}
              <motion.div
                variants={springVariants}
                initial="hidden"
                animate="visible"
                custom={0.7}
                className="relative w-full overflow-hidden opacity-70 select-none py-2"
                style={{
                  maskImage:
                    "linear-gradient(270deg, rgba(0,0,0,0) 0%, rgb(0, 0, 0) 20.6%, rgb(0, 0, 0) 50%, rgb(0, 0, 0) 80%, rgba(0, 0, 0, 0) 100%)",
                  WebkitMaskImage:
                    "linear-gradient(270deg, rgba(0,0,0,0) 0%, rgb(0, 0, 0) 20.6%, rgb(0, 0, 0) 50%, rgb(0, 0, 0) 80%, rgba(0, 0, 0, 0) 100%)",
                }}
              >
                <div
                  className="flex items-center shrink-0 w-max hover:[animation-play-state:paused]"
                  style={{
                    animation: "marqueeContactLogos 24s linear infinite",
                  }}
                >
                  <div className="flex items-center gap-16 pr-16 shrink-0">
                    {clientLogos.map((logo, idx) => (
                      <img
                        key={idx}
                        src={logo.src}
                        alt={logo.alt}
                        className="h-7 w-auto object-contain shrink-0 grayscale hover:grayscale-0 transition-opacity opacity-80 hover:opacity-100"
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-16 pr-16 shrink-0" aria-hidden="true">
                    {clientLogos.map((logo, idx) => (
                      <img
                        key={`clone-${idx}`}
                        src={logo.src}
                        alt={logo.alt}
                        className="h-7 w-auto object-contain shrink-0 grayscale hover:grayscale-0 transition-opacity opacity-80 hover:opacity-100"
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 5. Book Call Button (delay 0.8s) with Rolling Text */}
            <motion.div
              variants={springVariants}
              initial="hidden"
              animate="visible"
              custom={0.8}
              className="pt-2"
            >
              <a
                href="https://cal.com"
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setIsBookHovered(true)}
                onMouseLeave={() => setIsBookHovered(false)}
                className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-[#2E5EF0] hover:bg-[#1A46EF] text-[#F5F5F5] font-medium text-[16px] tracking-[-0.04em] transition-all duration-300 shadow-sm hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
              >
                <RollingText
                  text="Book 15-Mins Call"
                  isHovered={isBookHovered}
                  className="text-[#F5F5F5]"
                />
              </a>
            </motion.div>
          </div>

          {/* ================= RIGHT COLUMN (FORM) ================= */}
          <motion.div
            variants={springVariants}
            initial="hidden"
            animate="visible"
            custom={0.5}
            className="w-full lg:w-1/2"
          >
            <div className="w-full rounded-[24px] bg-white/60 backdrop-blur-md border border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] p-7 sm:p-9">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: "spring", duration: 0.6, bounce: 0.15 }}
                    className="py-16 text-center flex flex-col items-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-2">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-2xl font-semibold text-[#232323] tracking-tight">
                      Thank You!
                    </h3>
                    <p className="text-neutral-600 max-w-sm text-sm sm:text-base leading-relaxed">
                      We&apos;ve received your requirements and our team will get in touch with you in 48 hours or less.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: "", email: "", phone: "", company: "", message: "" });
                      }}
                      className="mt-4 px-6 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-sm font-medium transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* Growthic Logo Brand Header */}
                    <div className="pb-0.5">
                      <img
                        src="/images/contact-form-banner.png"
                        alt="Growthic"
                        className="h-7 w-auto object-contain"
                      />
                    </div>

                    {/* Form Intro Copy */}
                    <p className="text-[18px] sm:text-[20px] text-[#1b1b1b]/60 font-medium tracking-[-0.04em] leading-[1.4]">
                      <strong className="text-[#232323] font-semibold">No pressure, no pitches.</strong>{" "}
                      Share where your business stands and we&apos;ll take it from there.
                    </p>

                    {/* Name Field */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-medium text-[#232323] tracking-[-0.04em] leading-[1.4]">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="Full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[14px] font-medium tracking-[-0.04em] border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]"
                      />
                    </div>

                    {/* Work Email Field */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-medium text-[#232323] tracking-[-0.04em] leading-[1.4]">
                        Work Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[14px] font-medium tracking-[-0.04em] border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]"
                      />
                    </div>

                    {/* Phone Number Field */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-medium text-[#232323] tracking-[-0.04em] leading-[1.4]">
                        Phone number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Enter Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[14px] font-medium tracking-[-0.04em] border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]"
                      />
                    </div>

                    {/* Company Name Field */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-medium text-[#232323] tracking-[-0.04em] leading-[1.4]">
                        Company name
                      </label>
                      <input
                        type="text"
                        name="company"
                        placeholder="Enter Company name"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[14px] font-medium tracking-[-0.04em] border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all duration-300 ease-[cubic-bezier(0.44,0,0.56,1)]"
                      />
                    </div>

                    {/* Message Field */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[12px] font-medium text-[#232323] tracking-[-0.04em] leading-[1.4]">
                        Message
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        placeholder="Let us know how we can help"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-3.5 rounded-[12px] bg-[#1b1b1b]/[0.04] text-[#232323] placeholder:text-[#1b1b1b]/40 text-[14px] font-medium tracking-[-0.04em] border border-transparent focus:border-[#232323] focus:bg-white focus:outline-none transition-all duration-300 ease-[cubic-bezier(0.44,0,0.56,1)] resize-none"
                      />
                    </div>

                    {/* Agreement & Submit Row */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                      <p className="text-[14px] font-medium text-[#1b1b1b]/60 tracking-[-0.04em] leading-[1.6] max-w-xs">
                        By submitting you agree to our{" "}
                        <Link href="/terms" className="underline hover:text-[#232323] transition-colors">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="underline hover:text-[#232323] transition-colors">
                          Privacy Policy
                        </Link>
                      </p>

                      <button
                        type="submit"
                        disabled={loading}
                        onMouseEnter={() => setIsSubmitHovered(true)}
                        onMouseLeave={() => setIsSubmitHovered(false)}
                        className="w-full sm:w-auto min-w-[120px] px-8 py-3 rounded-full bg-[#2E5EF0] hover:bg-[#1A46EF] text-[#F5F5F5] font-medium text-[14px] tracking-[-0.04em] transition-all duration-300 shadow-sm hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] shrink-0 flex items-center justify-center disabled:opacity-70"
                      >
                        {loading ? (
                          <Loader2 className="w-5 h-5 animate-spin text-white" />
                        ) : (
                          <RollingText
                            text="Submit"
                            isHovered={isSubmitHovered}
                            className="text-[#F5F5F5]"
                          />
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes marqueeContactLogos {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
