"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const solutionItems = [
  {
    title: "Authority Building",
    description:
      "For leaders who've built something great but remain invisible outside their own company.",
    href: "/services/authority-building",
  },
  {
    title: "Content Engine",
    description:
      "For teams that are posting consistently but seeing nothing compound.",
    href: "/services/content-engine",
  },
  {
    title: "Employer Branding",
    description:
      "For companies competing for strong talent as much as customers.",
    href: "/services/employer-branding",
  },
  {
    title: "Digital Presence",
    description:
      "For brands whose website undersells everything else they're great at.",
    href: "/services/digital-presence",
  },
  {
    title: "Demand Acceleration",
    description:
      "For businesses that need pipeline now, not eventually.",
    href: "/services/demand-acceleration",
  },
];

const careerItems = [
  {
    title: "Open Roles & Perks",
    description:
      "Explore open positions, team benefits, and what working at Growthic looks like.",
    href: "/career",
    image: "/images/about/press/team-celebration.jpg",
    imageAlt: "Growthic team collaborating together in the studio",
  },
  {
    title: "Team and Culture",
    description:
      "Our shared operating values, creative rituals, and the people behind the work.",
    href: "/team-and-culture",
    image: "/images/about/press/team-outdoor.jpg",
    imageAlt: "Growthic team together outdoors during a retreat",
  },
];

const navLinks = [
  { label: "Solutions", href: "/services", hasDropdown: true },
  { label: "Our Work", href: "/our-work", hasDropdown: false },
  { label: "About", href: "/about", hasDropdown: false },
  { label: "Career", href: "/career", hasDropdown: true },
  { label: "Blogs", href: "/blogs", hasDropdown: false },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileCareerOpen, setMobileCareerOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"Solutions" | "Career" | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 4);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  // Prevent background body scroll while mobile drawer is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const openMenu = (menu: "Solutions" | "Career") => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenDropdown(menu);
  };

  const scheduleCloseMenus = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 120);
  };

  const isLinkActive = (label: string, href: string) => {
    if (label === "Solutions") {
      return pathname.startsWith("/services");
    }
    if (label === "Our Work") {
      return (
        pathname.startsWith("/our-work") ||
        pathname.startsWith("/case-stud") ||
        pathname.startsWith("/work")
      );
    }
    if (href === "/blogs") {
      return pathname.startsWith("/blogs") || pathname.startsWith("/blog");
    }
    if (href === "/career") {
      return (
        pathname.startsWith("/career") ||
        pathname.startsWith("/team-and-culture") ||
        pathname.startsWith("/culture")
      );
    }
    return pathname === href;
  };

  const solutionsOpen = openDropdown === "Solutions";
  const careerOpen = openDropdown === "Career";

  return (
    <>
      {/* Fixed Navigation Header:
          - Transparent at scroll = 0 over hero gradient
          - Transitions to clean frosted glass bar when scrolled so page copy never collides behind links */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full h-20 sm:h-[88px] px-5 sm:px-10 flex items-center justify-center transition-all duration-300 ${
          scrolled || openDropdown !== null
            ? "bg-white/50 backdrop-blur-md backdrop-saturate-150 border-b border-black/[0.05] shadow-[0_4px_20px_rgba(0,0,0,0.03)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="relative w-full max-w-[1200px] flex items-center justify-between">
          {/* Left: Brand Logo */}
          <Link href="/" className="flex items-center shrink-0 group min-w-[160px] lg:min-w-[200px] min-h-[44px]">
            <img
              src="https://framerusercontent.com/images/ewah885Iwp9KrSwdjheEHOKx9M.png"
              alt="GROWTHIC"
              className="h-9 sm:h-10 lg:h-[42px] w-auto object-contain transition-opacity duration-200 group-hover:opacity-80"
            />
          </Link>

          {/* Center: Desktop Navigation Links with Framer Dark Pill Hover/Active */}
          <nav
            className="hidden lg:flex items-center gap-2"
            onMouseLeave={scheduleCloseMenus}
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.label, link.href);
              const dropdownOpen =
                (link.label === "Solutions" && solutionsOpen) ||
                (link.label === "Career" && careerOpen);
              const pillHighlighted = dropdownOpen || active;

              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => {
                    if (link.label === "Solutions" || link.label === "Career") {
                      openMenu(link.label);
                    } else {
                      setOpenDropdown(null);
                    }
                  }}
                >
                  <Link
                    href={link.href}
                    aria-expanded={link.hasDropdown ? dropdownOpen : undefined}
                    onClick={() => setOpenDropdown(null)}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[16px] lg:text-[17.5px] font-normal tracking-[-0.01em] transition-all duration-200 ${
                      pillHighlighted
                        ? "bg-[#171717] text-white shadow-sm"
                        : "text-[#363636] hover:bg-[#171717] hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                </div>
              );
            })}
          </nav>

          {/* Right: Let's Talk CTA with Expanding Halo Ring */}
          <div className="hidden lg:flex items-center justify-end min-w-[180px]">
            <Link
              href="/contact"
              onMouseEnter={() => setCtaHovered(true)}
              onMouseLeave={() => setCtaHovered(false)}
              className="relative inline-flex items-center justify-center rounded-full group"
            >
              {/* Expanding Outer Halo Ring */}
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  inset: ctaHovered ? "-4px" : "0px",
                  opacity: ctaHovered ? 0.35 : 0,
                }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="absolute rounded-full border-2 border-[#2E5EF0] pointer-events-none"
              />
              <span className="relative z-10 px-6 py-2.5 rounded-full bg-[#2E5EF0] group-hover:bg-[#1a46ef] text-white text-[15.5px] font-normal tracking-[-0.01em] transition-colors duration-200 shadow-[0_4px_14px_rgba(46,94,240,0.28)]">
                Let&apos;s Talk
              </span>
            </Link>
          </div>

          {/* Mobile & Tablet Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full text-[#171717] hover:bg-black/5 transition-colors cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Desktop Career Mega-Menu Dropdown (aligned with header container) */}
        <AnimatePresence>
          {careerOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => openMenu("Career")}
              onMouseLeave={scheduleCloseMenus}
              className="hidden lg:block absolute top-[74px] left-0 right-0 px-5 sm:px-10 pt-3 z-50 pointer-events-auto"
            >
              <div className="max-w-[1200px] mx-auto rounded-[24px] p-5 lg:p-6 bg-white/95 backdrop-blur-2xl border border-black/[0.08] shadow-[0_24px_60px_rgba(0,0,0,0.09)]">
                <div className="grid grid-cols-2 gap-4">
                  {careerItems.map((item, idx) => {
                    const isSubActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpenDropdown(null)}
                        className={`group/item flex items-center gap-5 rounded-2xl p-3.5 transition-all duration-200 border ${
                          isSubActive
                            ? "bg-[#f5f8ff] border-[#2E5EF0]/20 hover:bg-[#171717] hover:border-[#171717]"
                            : "border-transparent hover:bg-[#171717] hover:border-[#171717]"
                        }`}
                      >
                        <div className="w-[180px] xl:w-[210px] h-[128px] rounded-xl overflow-hidden bg-neutral-100 shrink-0">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover/item:scale-105"
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between gap-2.5 pr-1">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[12px] font-semibold tracking-wider text-[#2E5EF0] group-hover/item:text-[#60a5fa] transition-colors">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-[16.5px] font-semibold text-[#171717] group-hover/item:text-white transition-colors">
                                {item.title}
                              </span>
                            </div>
                            <ArrowUpRight className="w-[17px] h-[17px] text-[#171717]/70 shrink-0 transition-all duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-white" />
                          </div>
                          <p className="text-[14px] leading-[1.55] text-[#6d6d74] group-hover/item:text-white/75 font-normal transition-colors">
                            {item.description}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop Solutions Mega-Menu Dropdown */}
        <AnimatePresence>
          {solutionsOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => openMenu("Solutions")}
              onMouseLeave={scheduleCloseMenus}
              className="hidden lg:block absolute top-[74px] left-0 right-0 px-5 sm:px-10 pt-3 z-50 pointer-events-auto"
            >
              <div className="max-w-[1200px] mx-auto rounded-[24px] p-5 lg:p-6 bg-white/95 backdrop-blur-2xl border border-black/[0.08] shadow-[0_24px_60px_rgba(0,0,0,0.09)]">
                <div className="grid grid-cols-3 gap-3">
                  {solutionItems.map((item, idx) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpenDropdown(null)}
                      className="group/item flex flex-col justify-between gap-2.5 rounded-2xl p-4 hover:bg-[#171717] transition-all duration-200 border border-transparent hover:border-[#171717]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] font-semibold tracking-wider text-[#2E5EF0] group-hover/item:text-[#60a5fa] transition-colors">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="text-[16px] font-semibold text-[#171717] group-hover/item:text-white transition-colors">
                            {item.title}
                          </span>
                        </div>
                        <ArrowUpRight className="w-[17px] h-[17px] text-[#171717]/70 shrink-0 transition-all duration-200 group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 group-hover/item:text-white" />
                      </div>
                      <p className="text-[14px] leading-[1.55] text-[#6d6d74] group-hover/item:text-white/75 font-normal transition-colors">
                        {item.description}
                      </p>
                    </Link>
                  ))}

                  {/* 6th Grid Slot: Direct Overview Link */}
                  <Link
                    href="/services"
                    onClick={() => setOpenDropdown(null)}
                    className="group/all flex flex-col justify-between gap-2.5 rounded-2xl p-4 bg-[#f5f6f8] hover:bg-[#2E5EF0] transition-all duration-200 border border-black/[0.04] hover:border-[#2E5EF0]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[16px] font-semibold text-[#171717] group-hover/all:text-white transition-colors">
                        Explore All Solutions
                      </span>
                      <ArrowUpRight className="w-[17px] h-[17px] text-[#171717] group-hover/all:text-white transition-transform duration-200 group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5" />
                    </div>
                    <p className="text-[12.5px] leading-[1.55] text-[#6d6d74] group-hover/all:text-white/85 transition-colors">
                      View our complete brand architecture, content, and demand systems catalog.
                    </p>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-[84px] inset-x-4 z-50 lg:hidden max-h-[calc(100vh-100px)] overflow-y-auto bg-white/95 backdrop-blur-2xl border border-black/[0.08] rounded-2xl p-5 shadow-2xl space-y-2"
          >
            {/* Expandable Solutions Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileSolutionsOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[16px] font-medium transition-colors ${
                  isLinkActive("Solutions", "/services")
                    ? "bg-[#171717] text-white"
                    : "text-[#171717] hover:bg-black/[0.04]"
                }`}
                aria-expanded={mobileSolutionsOpen}
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileSolutionsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {mobileSolutionsOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-2 rounded-2xl p-2.5 space-y-1 bg-[#f7f8fa] border border-black/[0.06]">
                      {solutionItems.map((item, idx) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="group/mitem flex items-start justify-between gap-2 p-2.5 rounded-xl hover:bg-[#171717] transition-colors"
                        >
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-semibold text-[#2E5EF0] group-hover/mitem:text-[#60a5fa]">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-[14px] font-semibold text-[#171717] group-hover/mitem:text-white">
                                {item.title}
                              </span>
                            </div>
                            <div className="text-[12px] text-[#6d6d74] group-hover/mitem:text-white/75 leading-snug mt-0.5">
                              {item.description}
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#171717] group-hover/mitem:text-white shrink-0 mt-0.5" />
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        onClick={() => setMobileMenuOpen(false)}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-white border border-black/[0.06] hover:bg-[#2E5EF0] hover:text-white text-[13px] font-semibold text-[#171717] transition-colors"
                      >
                        <span>View All Solutions</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Expandable Career Accordion */}
            <div>
              <button
                type="button"
                onClick={() => setMobileCareerOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[16px] font-medium transition-colors ${
                  isLinkActive("Career", "/career")
                    ? "bg-[#171717] text-white"
                    : "text-[#171717] hover:bg-black/[0.04]"
                }`}
                aria-expanded={mobileCareerOpen}
              >
                <span>Career</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    mobileCareerOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {mobileCareerOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-2 rounded-2xl p-2.5 space-y-1 bg-[#f7f8fa] border border-black/[0.06]">
                      {careerItems.map((item, idx) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className="group/mitem flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-[#171717] transition-colors"
                        >
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            className="w-14 h-12 rounded-lg object-cover object-center shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-semibold text-[#2E5EF0] group-hover/mitem:text-[#60a5fa]">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-[14px] font-semibold text-[#171717] group-hover/mitem:text-white">
                                {item.title}
                              </span>
                            </div>
                            <div className="text-[12px] text-[#6d6d74] group-hover/mitem:text-white/75 leading-snug mt-0.5">
                              {item.description}
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#171717] group-hover/mitem:text-white shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Remaining Direct Links */}
            {navLinks
              .filter((l) => !l.hasDropdown)
              .map((link) => {
                const active = isLinkActive(link.label, link.href);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3.5 py-2.5 rounded-xl text-[16px] font-medium transition-colors ${
                      active
                        ? "bg-[#171717] text-white"
                        : "text-[#171717] hover:bg-black/[0.04]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

            <div className="pt-2">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3 rounded-full bg-[#2E5EF0] hover:bg-[#1a46ef] text-white text-[14.5px] font-medium flex items-center justify-center shadow-lg transition-colors"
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
