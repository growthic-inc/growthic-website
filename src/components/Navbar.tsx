"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import Magnetic from "@/components/Magnetic";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showFloatingNav, setShowFloatingNav] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  const isHeroPage = pathname === "/" || pathname === "/hero-mockup";

  // Primary navbar gently dissolves as user scrolls down into the runway
  const primaryOpacity = useTransform(scrollY, [0, 160], [1, 0]);
  const primaryY = useTransform(scrollY, [0, 160], [0, -30]);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      // In hero pages, floating nav appears after the pinned scrollytelling runway (> 850px)
      // On regular pages, it appears immediately on scrolling down (> 80px)
      if (isHeroPage) {
        setShowFloatingNav(latest > 850);
      } else {
        setShowFloatingNav(latest > 80);
      }
    });
  }, [scrollY, isHeroPage]);

  const links = [
    { label: "Services", href: "/services" },
    { label: "Work", href: "#case-studies" },
    { label: "About", href: "/about" },
    { label: "Career", href: "/culture" },
    { label: "Blogs", href: "/blogs" },
  ];

  return (
    <>
      {/* 1. Primary Framer-Parity Navbar: sits at the top of the hero section */}
      <motion.header
        style={isHeroPage ? { opacity: primaryOpacity, y: primaryY } : undefined}
        className="absolute top-0 left-0 right-0 z-40 w-full pt-6 sm:pt-8 px-6 sm:px-12 flex justify-center pointer-events-auto"
      >
        <div className="w-full max-w-[1240px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0 group">
            <img
              src="https://framerusercontent.com/images/ewah885Iwp9KrSwdjheEHOKx9M.png?width=241&height=53"
              alt="GROWTHIC"
              className="h-7 sm:h-8 w-auto object-contain transition-opacity duration-200 group-hover:opacity-85"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-[15px] font-medium text-neutral-800">
            {links.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`transition-colors duration-200 relative py-1 ${
                    isActive ? "text-[#0051ff]" : "hover:text-[#0051ff]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-underline-static"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0051ff] rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Button with Magnetic Pull */}
          <div className="hidden md:flex items-center">
            <Magnetic strength={0.25}>
              <Link
                href="/contact"
                className="px-6 sm:px-7 py-2.5 rounded-full bg-[#1a46ef] hover:bg-blue-600 text-white font-medium text-[14.5px] transition-all shadow-[0_4px_16px_rgba(26,70,239,0.25)] hover:shadow-[0_6px_22px_rgba(26,70,239,0.35)] active:scale-95 block text-center"
              >
                Let&apos;s Talk
              </Link>
            </Magnetic>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-black hover:opacity-70 transition-opacity"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.header>

      {/* 2. Floating Sticky Pill Navbar: appears ONLY after passing the hero runway */}
      <AnimatePresence>
        {showFloatingNav && (
          <motion.header
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="fixed top-0 left-0 right-0 z-50 pt-3 sm:pt-4 px-4 sm:px-6 flex justify-center pointer-events-none"
          >
            <div className="pointer-events-auto transition-all duration-300 w-full max-w-[960px] bg-white/85 backdrop-blur-xl border border-black/8 shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-full px-5 sm:px-7 py-2.5 sm:py-3 flex items-center justify-between">
              {/* Logo */}
              <Link href="/" className="flex items-center shrink-0 group">
                <img
                  src="https://framerusercontent.com/images/ewah885Iwp9KrSwdjheEHOKx9M.png?width=241&height=53"
                  alt="GROWTHIC"
                  className="h-6 w-auto object-contain transition-opacity group-hover:opacity-85"
                />
              </Link>

              {/* Desktop Navigation Links */}
              <nav className="hidden md:flex items-center gap-8 lg:gap-10">
                {links.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      className={`text-[14px] font-medium transition-colors duration-200 relative py-1 ${
                        isActive ? "text-[#0051ff]" : "text-black/80 hover:text-[#0051ff]"
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="nav-underline-floating"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0051ff] rounded-full"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>

              {/* Right Action Button */}
              <div className="hidden md:flex items-center">
                <Magnetic strength={0.25}>
                  <Link
                    href="/contact"
                    className="rounded-full bg-[#1a46ef] hover:bg-blue-600 text-white font-medium tracking-wide transition-all shadow-[0_4px_16px_rgba(26,70,239,0.25)] hover:shadow-[0_6px_22px_rgba(26,70,239,0.35)] active:scale-95 block text-center px-6 py-2 text-[13.5px]"
                  >
                    Let&apos;s Talk
                  </Link>
                </Magnetic>
              </div>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-1.5 text-black hover:opacity-70 transition-opacity"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </motion.header>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 inset-x-4 z-50 md:hidden bg-white/95 backdrop-blur-2xl border border-black/8 rounded-2xl p-6 shadow-2xl space-y-4"
          >
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-base font-medium text-black hover:text-[#0051ff] py-1"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 rounded-full bg-[#1a46ef] text-white text-[14px] font-medium flex items-center justify-center shadow-lg"
              >
                Let&apos;s Talk
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
