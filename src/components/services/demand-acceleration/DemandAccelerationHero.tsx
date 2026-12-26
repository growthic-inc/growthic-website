"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { demandAccelerationData } from "@/lib/services/demandAccelerationData";
import BlueprintGridOverlay from "@/components/ui/BlueprintGridOverlay";

export default function DemandAccelerationHero() {
  const {
    badge,
    title,
    subtitle,
    heroVideo,
    heroTickerPills,
    hookHeading,
    hookParagraph,
    categoryPills,
  } = demandAccelerationData;

  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const phoneParallaxY = useTransform(scrollYProgress, [0, 1], [16, -24]);
  const badgeParallaxY = useTransform(scrollYProgress, [0, 1], [10, -18]);

  // Responsive scale factor calculation for mobile/small screens so 946px stage scales smoothly
  const [stageScale, setStageScale] = useState(1);

  useEffect(() => {
    function handleResize() {
      const w = window.innerWidth;
      if (w < 1000) {
        // Leave 32px margin, scale down smoothly from 946px
        const scale = Math.min(1, Math.max(0.36, (w - 32) / 946));
        setStageScale(scale);
      } else {
        setStageScale(1);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Duplicate ticker pills for continuous infinite marquee loop
  const marqueePills = [
    ...heroTickerPills,
    ...heroTickerPills,
    ...heroTickerPills,
    ...heroTickerPills,
  ];

  return (
    <section
      className="relative w-full flex flex-col items-center justify-start overflow-clip bg-white"
      style={{
        minHeight: "1425px",
        paddingTop: "123px",
      }}
    >
      {/* Fading Blueprint Grid matching Homepage & /about */}
      <BlueprintGridOverlay />
      {/* 1. Top Header Container (.framer-2lc08l: width 1072px, padding 61px 0 119px) */}
      <div className="w-full max-w-[1072px] px-4 sm:px-6 pt-[61px] pb-[70px] sm:pb-[100px] lg:pb-[119px] flex flex-col items-center text-center gap-2.5 relative z-10">
        {/* Section Title Pill (Solutions with spinning triangle icon) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-[11px] mb-2 select-none"
        >
          {/* Continuously Rotating 3-Circle / Triangle Icon */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{
              repeat: Infinity,
              duration: 4,
              ease: "linear",
            }}
            className="w-5 h-5 flex items-center justify-center shrink-0 origin-center text-[#575757]"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                d="M 3.958 0 C 2.485 0 1.291 1.194 1.291 2.667 C 1.291 3.415 1.602 4.09 2.1 4.575 L 0 8.249 L 1.159 8.908 L 3.261 5.23 C 3.484 5.29 3.715 5.333 3.958 5.333 C 5.43 5.333 6.624 4.139 6.624 2.667 C 6.624 1.194 5.43 0 3.958 0 Z M 3.958 4 C 3.221 4 2.624 3.403 2.624 2.667 C 2.624 1.93 3.221 1.333 3.958 1.333 C 4.694 1.333 5.291 1.93 5.291 2.667 C 5.291 3.403 4.694 4 3.958 4 Z"
                transform="translate(6.042 2.667)"
              />
              <path
                d="M 5.239 2 C 4.941 0.852 3.908 0 2.667 0 C 1.194 0 0 1.194 0 2.667 C 0 4.139 1.194 5.333 2.667 5.333 C 3.908 5.333 4.941 4.481 5.239 3.333 L 9.393 3.333 L 9.393 2 Z M 2.667 4 C 1.93 4 1.333 3.403 1.333 2.667 C 1.333 1.93 1.93 1.333 2.667 1.333 C 3.403 1.333 4 1.93 4 2.667 C 4 3.403 3.403 4 2.667 4 Z"
                transform="translate(2 12)"
              />
              <path
                d="M 3.958 3.575 C 3.715 3.575 3.484 3.618 3.261 3.679 L 1.159 0 L 0 0.66 L 2.1 4.333 C 1.602 4.818 1.291 5.492 1.291 6.242 C 1.291 7.714 2.485 8.908 3.958 8.908 C 5.43 8.908 6.624 7.714 6.624 6.242 C 6.624 4.769 5.43 3.575 3.958 3.575 Z M 3.958 7.575 C 3.221 7.575 2.624 6.978 2.624 6.242 C 2.624 5.505 3.221 4.908 3.958 4.908 C 4.694 4.908 5.291 5.505 5.291 6.242 C 5.291 6.978 4.694 7.575 3.958 7.575 Z"
                transform="translate(11.376 8.425)"
              />
            </svg>
          </motion.div>
          <span className="font-geist text-base sm:text-[18px] font-medium text-[#575757] tracking-tight">
            {badge}
          </span>
        </motion.div>

        {/* Title: Inria Serif Italic 76px Brand Blue #2E5EF0 */}
        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, delay: 0.4, duration: 1 }}
          className="font-inria text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-bold italic tracking-[-0.03em] leading-[1.1em] text-[#2E5EF0]"
        >
          {title}
        </motion.h1>

        {/* Subtitle: 18px line-height 150% */}
        <motion.p
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, delay: 0.6, duration: 1 }}
          className="font-geist text-base sm:text-[18px] text-[#0A0A0A]/85 max-w-[620px] leading-[150%] mt-2"
        >
          {subtitle}
        </motion.p>
      </div>

      {/* 2. Video + Ticker Container (.framer-ilo01m: width 1050px, gap 30px) */}
      <div
        ref={stageRef}
        className="w-full max-w-[1050px] flex flex-col items-center justify-center gap-[30px] relative z-10 px-2 sm:px-4"
      >
        {/* Responsive Stage Wrapper: Full 946x539 on desktop, cleanly scaled on mobile */}
        <div
          className="relative flex justify-center items-center"
          style={{
            width: "100%",
            maxWidth: "946px",
            height: `${539 * stageScale}px`,
          }}
        >
          <div
            className="origin-top shrink-0"
            style={{
              width: "946px",
              height: "539px",
              transform: `scale(${stageScale})`,
              transformOrigin: "top center",
              position: "relative",
              overflow: "clip",
            }}
          >
            {/* Left Angled Phone (.framer-e11f63-container) */}
            <motion.div
              initial={{ opacity: 0.001, y: 20, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: -8 }}
              transition={{ type: "spring", bounce: 0.2, delay: 0.3, duration: 0.6 }}
              style={{
                position: "absolute",
                bottom: "-120px",
                left: "111px",
                zIndex: 2,
                y: phoneParallaxY,
                WebkitMaskImage:
                  "linear-gradient(1deg, rgba(0,0,0,0) 33%, #000 76%)",
                maskImage:
                  "linear-gradient(1deg, rgba(0,0,0,0) 33%, #000 76%)",
              }}
              className="will-change-transform"
            >
              <div
                style={{
                  width: "295px",
                  height: "580px",
                  backgroundColor: "rgb(28, 28, 28)",
                  borderRadius: "60px",
                  padding: "10px",
                  boxShadow: "0 16px 40px rgba(0,0,0,0.16)",
                }}
              >
                <div
                  style={{
                    width: "275px",
                    height: "560px",
                    borderRadius: "50px",
                    overflow: "clip",
                    position: "relative",
                  }}
                >
                  <img
                    src={heroVideo.phoneLeftSrc}
                    alt="Demand Creative Left"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Right Angled Phone (.framer-ce1hi9-container) */}
            <motion.div
              initial={{ opacity: 0.001, y: 20, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: 10 }}
              transition={{ type: "spring", bounce: 0.2, delay: 0.3, duration: 0.6 }}
              style={{
                position: "absolute",
                bottom: "-120px",
                left: "521px",
                zIndex: 2,
                y: phoneParallaxY,
                WebkitMaskImage:
                  "linear-gradient(1deg, rgba(0,0,0,0) 33%, #000 76%)",
                maskImage:
                  "linear-gradient(1deg, rgba(0,0,0,0) 33%, #000 76%)",
              }}
              className="will-change-transform"
            >
              <div
                style={{
                  width: "295px",
                  height: "580px",
                  backgroundColor: "rgb(28, 28, 28)",
                  borderRadius: "60px",
                  padding: "10px",
                  boxShadow: "0 16px 40px rgba(0,0,0,0.16)",
                }}
              >
                <div
                  style={{
                    width: "275px",
                    height: "560px",
                    borderRadius: "50px",
                    overflow: "clip",
                    position: "relative",
                  }}
                >
                  <img
                    src={heroVideo.phoneRightSrc}
                    alt="Demand Creative Right"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Center Video Phone with Notch (.framer-1503vpb-container) */}
            <motion.div
              initial={{ opacity: 0.001, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", bounce: 0.2, delay: 0.2, duration: 0.6 }}
              style={{
                position: "absolute",
                top: 0,
                left: "50%",
                x: "-50%",
                zIndex: 4,
                WebkitMaskImage:
                  "linear-gradient(rgb(0, 0, 0) 66%, rgba(0, 0, 0, 0) 88%)",
                maskImage:
                  "linear-gradient(rgb(0, 0, 0) 66%, rgba(0, 0, 0, 0) 88%)",
              }}
              className="will-change-transform"
            >
              <div
                style={{
                  width: "295px",
                  height: "580px",
                  backgroundColor: "rgb(28, 28, 28)",
                  borderRadius: "60px",
                  padding: "10px",
                  boxShadow: "0 24px 60px rgba(0,0,0,0.22)",
                  position: "relative",
                }}
              >
                {/* Dynamic Island Notch (.framer-nyd06y) */}
                <div
                  style={{
                    width: "80px",
                    height: "25px",
                    backgroundColor: "rgb(28, 28, 28)",
                    borderRadius: "20px",
                    position: "absolute",
                    top: "25px",
                    left: "50%",
                    transform: "translateX(-50%)",
                    zIndex: 10,
                  }}
                />

                <div
                  style={{
                    width: "275px",
                    height: "560px",
                    borderRadius: "50px",
                    overflow: "clip",
                    position: "relative",
                    backgroundColor: "#000",
                  }}
                >
                  <video
                    src={heroVideo.videoSrc}
                    poster={heroVideo.posterSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Floating Badge 1: Like Position 1 (.framer-x1pdvh-container: top 26px, left 235px) */}
            <motion.div
              initial={{ opacity: 0.001, y: 20, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: 7 }}
              transition={{ type: "spring", bounce: 0.2, delay: 0.4, duration: 0.4 }}
              style={{
                position: "absolute",
                top: "26px",
                left: "235px",
                zIndex: 4,
                y: badgeParallaxY,
              }}
              className="will-change-transform select-none"
            >
              <div
                style={{
                  backgroundColor: "rgb(255, 255, 255)",
                  border: "1px solid rgb(219, 219, 219)",
                  borderRadius: "40px",
                  padding: "10px 20px",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "max-content",
                }}
              >
                {/* Framer SVG #3277423930: Heart Icon */}
                <svg
                  className="w-[21px] h-[21px] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  role="presentation"
                >
                  <path
                    d="M 14.57 0.103 C 16.775 0.105 18.762 1.433 19.605 3.47 C 20.448 5.507 19.981 7.851 18.422 9.41 L 17.774 10.064 L 16.914 10.918 L 10.062 17.77 L 3.21 10.919 L 2.35 10.065 L 1.702 9.411 C 0.263 8.048 -0.322 6.01 0.173 4.09 C 0.669 2.171 2.167 0.671 4.086 0.174 C 6.006 -0.323 8.043 0.261 9.408 1.699 L 10.062 2.353 L 10.717 1.699 C 11.739 0.678 13.125 0.104 14.569 0.104"
                    fill="rgb(255, 41, 41)"
                    fillOpacity="0.16"
                    transform="translate(1.98 2.981)"
                  />
                  <path
                    d="M 14.57 0.103 C 16.775 0.105 18.762 1.433 19.605 3.47 C 20.448 5.507 19.981 7.851 18.422 9.41 L 17.774 10.064 L 16.914 10.918 L 10.062 17.77 L 3.21 10.919 L 2.35 10.065 L 1.702 9.411 C 0.263 8.048 -0.322 6.01 0.173 4.09 C 0.669 2.171 2.167 0.671 4.086 0.174 C 6.006 -0.323 8.043 0.261 9.408 1.699 L 10.062 2.353 L 10.717 1.699 C 11.739 0.678 13.125 0.104 14.569 0.104"
                    fill="transparent"
                    stroke="rgb(255, 41, 41)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    transform="translate(1.98 2.981)"
                  />
                </svg>
                <span className="font-geist text-[15px] font-medium text-[rgb(28,28,28)] tracking-[-0.01em]">
                  20K+ Likes
                </span>
              </div>
            </motion.div>

            {/* Floating Badge 2: Reach Card (.framer-o5r6g3-container: top 29px, left 560px) */}
            <motion.div
              initial={{ opacity: 0.001, y: 20, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: -10 }}
              transition={{ type: "spring", bounce: 0.2, delay: 0.4, duration: 0.4 }}
              style={{
                position: "absolute",
                top: "29px",
                left: "560px",
                zIndex: 4,
                y: badgeParallaxY,
              }}
              className="will-change-transform select-none"
            >
              <div
                style={{
                  backgroundColor: "rgb(255, 255, 255)",
                  border: "1px solid rgb(219, 219, 219)",
                  borderRadius: "40px",
                  padding: "10px 20px",
                  boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "max-content",
                }}
              >
                {/* Framer SVG #1578267336: Globe/Reach Icon */}
                <svg
                  className="w-[21px] h-[21px] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  role="presentation"
                >
                  <path
                    d="M 10 20 C 15.523 20 20 15.523 20 10 C 20 4.477 15.523 0 10 0 C 4.477 0 0 4.477 0 10 C 0 15.523 4.477 20 10 20"
                    fill="rgb(41, 194, 255)"
                    fillOpacity="0.16"
                    transform="translate(2 2)"
                  />
                  <path
                    d="M 9.424 20.895 C 9.675 21.224 10.146 21.288 10.475 21.037 C 10.805 20.785 10.868 20.314 10.617 19.985 Z M 10.683 1.429 C 10.853 1.218 10.895 0.931 10.794 0.68 C 10.693 0.428 10.463 0.251 10.195 0.216 C 9.926 0.181 9.659 0.294 9.497 0.511 Z M 12.077 0.515 C 11.826 0.185 11.355 0.122 11.025 0.373 C 10.695 0.624 10.632 1.095 10.883 1.425 Z M 10.817 19.981 C 10.647 20.192 10.605 20.479 10.706 20.73 C 10.807 20.982 11.037 21.159 11.305 21.194 C 11.574 21.229 11.841 21.116 12.003 20.899 Z M 20 10.75 C 20 15.859 15.859 20 10.75 20 L 10.75 21.5 C 16.687 21.5 21.5 16.687 21.5 10.75 Z M 10.75 20 C 5.641 20 1.5 15.859 1.5 10.75 L 0 10.75 C 0 16.687 4.813 21.5 10.75 21.5 Z M 1.5 10.75 C 1.5 5.641 5.641 1.5 10.75 1.5 L 10.75 0 C 4.813 0 0 4.813 0 10.75 Z M 10.75 1.5 C 15.859 1.5 20 5.641 20 10.75 L 21.5 10.75 C 21.5 4.813 16.687 0 10.75 0 Z M 10.617 19.985 C 8.592 17.332 7.497 14.087 7.5 10.75 L 6 10.75 C 6 14.56 7.278 18.079 9.424 20.895 Z M 7.5 10.75 C 7.5 7.28 8.682 4.011 10.683 1.43 L 9.497 0.51 C 7.23 3.442 6 7.044 6 10.75 Z M 10.883 1.425 C 12.908 4.078 14.003 7.323 14 10.66 L 15.5 10.66 C 15.5 6.85 14.222 3.331 12.077 0.515 Z M 14 10.66 C 14 14.13 12.818 17.399 10.817 19.98 L 12.003 20.9 C 14.27 17.968 15.5 14.366 15.5 10.66 Z M 10.75 15.5 C 13.34 15.5 15.67 16.562 17.355 18.276 L 18.425 17.224 C 16.405 15.16 13.638 13.998 10.75 14 Z M 17.354 3.226 C 15.618 5.005 13.236 6.005 10.75 6 L 10.75 7.5 C 13.76 7.5 16.48 6.263 18.426 4.274 Z M 10.75 6 C 8.264 6.002 5.883 5.001 4.145 3.224 L 3.075 4.276 C 5.095 6.34 7.862 7.502 10.75 7.5 Z M 4.146 18.275 C 5.882 16.496 8.264 15.495 10.75 15.5 L 10.75 14 C 7.74 14 5.02 15.237 3.074 17.226 Z M 0.75 11.5 L 20.75 11.5 L 20.75 10 L 0.75 10 Z"
                    fill="rgb(41, 194, 255)"
                    transform="translate(1.25 1.25)"
                  />
                </svg>
                <span className="font-geist text-[15px] font-medium text-[rgb(28,28,28)] tracking-[-0.01em]">
                  2.2M Reach
                </span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Ticker (.framer-1g83572: width 100% with gradient mask) */}
        <div
          className="w-full max-w-[1050px] overflow-hidden py-1"
          style={{
            WebkitMaskImage:
              "linear-gradient(270deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 18.0673% 55.2523%, rgb(0, 0, 0) 76.2264%, rgba(0, 0, 0, 0) 100%)",
            maskImage:
              "linear-gradient(270deg, rgba(0, 0, 0, 0) 0%, rgb(0, 0, 0) 18.0673% 55.2523%, rgb(0, 0, 0) 76.2264%, rgba(0, 0, 0, 0) 100%)",
          }}
        >
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
            className="flex items-center gap-3 shrink-0 will-change-transform"
          >
            {marqueePills.map((pillText, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "rgb(255, 255, 255)",
                  border: "1px solid rgb(219, 219, 219)",
                  borderRadius: "9999px",
                  padding: "10px 20px 10px 10px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
                className="shrink-0 select-none whitespace-nowrap"
              >
                {/* Framer SVG #2883338743: Circle with Checkmark */}
                <svg
                  className="w-[27px] h-[27px] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  role="presentation"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="rgb(28, 28, 28)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 8.25 12.75 L 10.5 15 L 15.75 9.75"
                    stroke="rgb(28, 28, 28)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <span className="font-geist text-[15px] sm:text-[16px] font-medium text-[rgb(28,28,28)] tracking-tight">
                  {pillText}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* 3. Value Card (.framer-12vlrdw: width 1200px, max-width 1300px, padding: 60px 0 0) */}
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10 pt-[60px] pb-12 sm:pb-16 flex flex-col items-center justify-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "12px",
            padding: "40px 40px 40px 27px",
            boxShadow: "0 4px 30px rgba(0,0,0,0.04)",
          }}
          className="w-full flex flex-col items-center text-center gap-11 border-0 outline-none"
        >
          {/* Inner Text Block (.framer-zx3ry4: gap 30px) */}
          <div className="w-full flex flex-col items-center text-center gap-[30px]">
            {/* Heading (.framer-18r5cc7: Geist 500, 30px, line-height 128%) */}
            <h2 className="font-geist text-2xl sm:text-[30px] font-medium tracking-[-0.01em] text-[rgb(38,38,38)] leading-[128%] max-w-3xl text-balance">
              For businesses that{" "}
              <span className="font-inria italic font-bold text-[#2E5EF0]">
                need pipeline now,
              </span>{" "}
              not eventually.
            </h2>

            {/* Paragraph (.framer-5nkjmo p: 19px, line-height 150%) */}
            <p className="font-geist text-base sm:text-[19px] text-[#6E6E6E] max-w-[780px] leading-[155%] font-normal text-balance">
              {hookParagraph}
            </p>

            {/* 4 Category Tags (.framer-127r7mq: gap 16px) */}
            <div className="flex flex-wrap items-center justify-center gap-4 w-full">
              {categoryPills.map((pill, idx) => (
                <motion.span
                  key={idx}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  style={{
                    backgroundColor: pill.bgColor,
                    borderColor: pill.borderColor,
                    color: pill.textColor,
                  }}
                  className="inline-block px-4 py-1.5 rounded-full border text-sm font-medium select-none shadow-2xs cursor-default"
                >
                  {pill.label}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
