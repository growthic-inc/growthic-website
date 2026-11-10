"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Magnetic from "@/components/Magnetic";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const links = [
    { label: "Services", href: "/services" },
    { label: "Work", href: "/case-studies" },
    { label: "About", href: "/about" },
    { label: "Career", href: "/career" },
    { label: "Blogs", href: "/blogs" },
  ];

  return (
    <>
      {/* Top Navigation Bar:
          - Stays in its original position at the top of the page
          - Overlays page content cleanly (transparent background)
          - Scrolls away with the page (no sticky / fixed navigation) */}
      <header className="absolute top-0 left-0 right-0 z-40 w-full h-20 px-6 sm:px-12 flex items-center justify-center bg-transparent pointer-events-auto">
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
              const isActive =
                link.label === "Work"
                  ? pathname.startsWith("/case-stud") || pathname.startsWith("/work")
                  : link.href === "/blogs"
                  ? pathname.startsWith("/blogs") || pathname.startsWith("/blog")
                  : link.href === "/services"
                  ? pathname.startsWith("/services")
                  : link.href === "/career"
                  ? pathname.startsWith("/career")
                  : pathname === link.href;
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
      </header>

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
