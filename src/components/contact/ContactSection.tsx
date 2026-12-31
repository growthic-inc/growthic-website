"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Star, CheckCircle2, Loader2 } from "lucide-react";
import HeroBackground from "@/components/ui/HeroBackground";
import Eyebrow from "@/components/ui/Eyebrow";
import RollingText from "@/components/ui/RollingText";
import { siteConfig } from "@/lib/mockData";
import { CLIENT_LOGOS, type ClientLogoShape } from "@/lib/clientLogos";

const CONTACT_LOGO_SIZE: Record<ClientLogoShape, string> = {
  wide: "h-4 sm:h-[18px]",
  square: "h-6",
};

// Real Growthic client avatars localized from thegrowthic.com
const clientAvatars = [
  {
    src: "/images/testimonials/devang-jain.jpeg",
    alt: "Devang Jain, Favcy VB",
  },
  {
    src: "/images/testimonials/sovit-manjani.jpeg",
    alt: "Sovit Manjani, YUBHA",
  },
  {
    src: "/images/testimonials/robert-brown.jpeg",
    alt: "Robert Brown, BlueBox Finance UK",
  },
  {
    src: "/images/testimonials/anupam-roongta.png",
    alt: "Anupam Roongta, Ex PhonePe",
  },
  {
    src: "/images/testimonials/gauhar-junnarkar.webp",
    alt: "Gauhar Junnarkar, Microsoft",
  },
];

// Verified client brands shared with homepage scroller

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
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitHovered, setIsSubmitHovered] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const formLoadedAtRef = useRef<number>(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
  });

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setLoading(true);
    try {
      const elapsedMs = formLoadedAtRef.current
        ? Date.now() - formLoadedAtRef.current
        : 0;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          _hp: honeypot,
          _elapsed_ms: elapsedMs,
        }),
      });

      const rawText = await res.text().catch(() => "");
      let data: { success?: boolean; message?: string } = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = {};
      }

      if (!res.ok || data.success === false) {
        setSubmitError(
          data.message ||
            `We could not send your message right now (HTTP ${res.status}). Your details are saved below so you can retry.`
        );
        return;
      }

      setSubmitted(true);
    } catch (err) {
      console.warn("Contact form submit notice:", err);
      setSubmitError(
        "Unable to connect right now. Your details are saved below so you can try again or email us directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="relative w-full pt-32 sm:pt-40 pb-20 sm:pb-28 overflow-x-clip bg-surface"
    >
      {/* Shared Interactive Canvas Dot-Matrix Grid */}
      <HeroBackground interactive skyVariant="standard" />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-12 lg:gap-14">
          {/* ================= LEFT COLUMN (STICKY) ================= */}
          <div className="w-full lg:w-1/2 flex flex-col items-start gap-7 lg:sticky lg:top-[120px]">
            {/* 1. Pill Tag (delay 0.3s) */}
            <motion.div
              variants={springVariants}
              initial="hidden"
              animate="visible"
              custom={0.3}
            >
              <Eyebrow variant="pill">
                Let&apos;s get started
              </Eyebrow>
            </motion.div>

            {/* 2. Headline <h1> (delay 0.4s) */}
            <motion.h1
              variants={springVariants}
              initial="hidden"
              animate="visible"
              custom={0.4}
              className="text-style-h1-compact"
            >
              The first step to
              <br />
              category dominance
              <br />
              starts here.
            </motion.h1>

            {/* 3. Subtitle <p> (delay 0.5s) */}
            <motion.p
              variants={springVariants}
              initial="hidden"
              animate="visible"
              custom={0.5}
              className="text-style-body-lg max-w-lg"
            >
              Share your goals below and our team will get in touch with you within 48 hours or less. That is our promise.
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
                    animation: "marqueeContactLogos 56s linear infinite",
                  }}
                >
                  <div className="flex items-center gap-12 pr-12 shrink-0">
                    {CLIENT_LOGOS.map((logo, idx) => (
                      <Image
                        key={idx}
                        src={logo.src}
                        alt={logo.alt}
                        width={120}
                        height={24}
                        loading="eager"
                        className={`${CONTACT_LOGO_SIZE[logo.shape]} w-auto object-contain shrink-0 grayscale hover:grayscale-0 transition-opacity opacity-80 hover:opacity-100`}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-12 pr-12 shrink-0" aria-hidden="true">
                    {CLIENT_LOGOS.map((logo, idx) => (
                      <Image
                        key={`clone-${idx}`}
                        src={logo.src}
                        alt={logo.alt}
                        width={120}
                        height={24}
                        loading="eager"
                        className={`${CONTACT_LOGO_SIZE[logo.shape]} w-auto object-contain shrink-0 grayscale hover:grayscale-0 transition-opacity opacity-80 hover:opacity-100`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 5. Direct Scoping Emails & Office Address (delay 0.8s) */}
            <motion.div
              variants={springVariants}
              initial="hidden"
              animate="visible"
              custom={0.8}
              className="pt-2 w-full"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 pt-6 border-t-2 border-black/25 max-w-xl">
                <div>
                  <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#171717] block mb-1">
                    General &amp; Inquiries
                  </span>
                  <a
                    href="mailto:contact@thegrowthic.com"
                    className="inline-flex items-center py-1 text-[15px] sm:text-[16px] text-[#3a3a3a] hover:text-brand transition-colors"
                  >
                    contact@thegrowthic.com
                  </a>
                </div>
                <div>
                  <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#171717] block mb-1">
                    Business Development
                  </span>
                  <a
                    href="mailto:nick.s@thegrowthic.com"
                    className="inline-flex items-center py-1 text-[15px] sm:text-[16px] text-[#3a3a3a] hover:text-brand transition-colors"
                  >
                    nick.s@thegrowthic.com
                  </a>
                </div>
                <div>
                  <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#171717] block mb-1">
                    Careers &amp; Talent
                  </span>
                  <a
                    href="mailto:hr@thegrowthic.com"
                    className="inline-flex items-center py-1 text-[15px] sm:text-[16px] text-[#3a3a3a] hover:text-brand transition-colors"
                  >
                    hr@thegrowthic.com
                  </a>
                </div>
                <div>
                  <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#171717] block mb-1">
                    Head Office
                  </span>
                  <span className="inline-block py-1 text-[15px] sm:text-[16px] text-[#3a3a3a] leading-relaxed">
                    {siteConfig.address}
                  </span>
                </div>
              </div>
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
                      className="mt-4 px-7 py-3 min-h-[46px] rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-[15px] font-medium transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form key="form" onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* Growthic Logo Brand Header */}
                    <div className="pb-0.5">
                      <Image
                        src="/images/contact-form-banner.png"
                        alt="Growthic"
                        width={140}
                        height={28}
                        sizes="140px"
                        className="h-7 w-auto object-contain"
                      />
                    </div>

                    {/* Form Intro Copy */}
                    <p className="text-[18px] sm:text-[20px] text-[#1b1b1b]/60 font-medium tracking-[-0.04em] leading-[1.4]">
                      <strong className="text-[#232323] font-semibold">No pressure, no pitches.</strong>{" "}
                      Share where your business stands and we&apos;ll take it from there.
                    </p>

                    {/* Honeypot field (hidden from assistive tech, keyboard focus, and password managers) */}
                    <div aria-hidden="true" className="sr-only">
                      <label htmlFor="contact_notes_hp">Notes</label>
                      <input
                        id="contact_notes_hp"
                        name="contact_notes_hp"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        data-1p-ignore
                        data-lpignore="true"
                        data-bwignore
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                      />
                    </div>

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

                    {submitError && (
                      <div
                        role="alert"
                        className="rounded-[12px] border border-red-200 bg-red-50 px-4 py-3 text-[13.5px] text-red-700 leading-relaxed"
                      >
                        <p>{submitError}</p>
                        <p className="mt-1 font-medium">
                          Or reach us directly at{" "}
                          <a
                            href="mailto:contact@thegrowthic.com"
                            className="underline hover:text-red-900"
                          >
                            contact@thegrowthic.com
                          </a>
                          .
                        </p>
                      </div>
                    )}

                    {/* Agreement & Submit Row */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                      <p className="text-[14px] font-medium text-[#1b1b1b]/60 tracking-[-0.04em] leading-[1.6] max-w-xs">
                        By submitting you agree to our{" "}
                        <Link href="/terms" className="inline-block py-1.5 underline hover:text-[#232323] transition-colors">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="inline-block py-1.5 underline hover:text-[#232323] transition-colors">
                          Privacy Policy
                        </Link>
                      </p>

                      <button
                        type="submit"
                        disabled={loading}
                        onMouseEnter={() => setIsSubmitHovered(true)}
                        onMouseLeave={() => setIsSubmitHovered(false)}
                        className="w-full sm:w-auto min-w-[148px] min-h-[48px] px-9 py-3.5 rounded-pill bg-brand hover:bg-brand-hover text-[#F5F5F5] font-medium text-[15.5px] sm:text-[16px] tracking-[-0.01em] transition-all duration-base shadow-tok-sm hover:shadow-brand active:scale-[0.98] shrink-0 flex items-center justify-center disabled:opacity-70 cursor-pointer"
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
