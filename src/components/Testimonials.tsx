"use client";

import React, { useState, useMemo, useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { TestimonialItem } from "@/lib/types";

const TRUST_TAGLINE =
  "We help founders and teams turn real work into brands people trust.";

function ScrollRevealChar({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const color = useTransform(progress, range, [
    "rgba(0, 0, 0, 0.24)",
    "rgb(0, 0, 0)",
  ]);
  return <motion.span style={{ color }}>{char}</motion.span>;
}

function ScrollGreyToBlackText({
  text,
  progress,
}: {
  text: string;
  progress: MotionValue<number>;
}) {
  const words = text.split(" ");
  const totalChars = text.length;
  let cursor = 0;

  return (
    <>
      {words.map((word, wIdx) => {
        const wordStart = cursor;
        cursor += word.length + 1;
        return (
          <React.Fragment key={wIdx}>
            <span className="inline-block whitespace-nowrap">
              {Array.from(word).map((char, cIdx) => {
                const charPos = wordStart + cIdx;
                const start = charPos / totalChars;
                const end = Math.min(1, start + 0.04);
                return (
                  <ScrollRevealChar
                    key={cIdx}
                    char={char}
                    progress={progress}
                    range={[start, end]}
                  />
                );
              })}
            </span>
            {wIdx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </>
  );
}

interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
}

const testimonialsData: Testimonial[] = [
  {
    id: "devang-jain",
    quote:
      "“I’m impressed by Growthic’s unique content creation approach. Their well-researched content resonates perfectly with my target audience, a distinction I haven’t seen in other organizations. The Growthic team has met our initial objectives with excellence, providing a fantastic overall experience.”",
    name: "Devang Jain",
    role: "Founding Team, Favcy VB",
    avatar:
      "https://thegrowthic.com/wp-content/uploads/2025/08/1707986744417-120x120.jpeg",
  },
  {
    id: "sovit-manjani",
    quote:
      "“After a meeting with Growthic, they grasped our trading nuances and targeted the right audience. Growthic excelled in strategy and content creation. In just a month, our LinkedIn visibility rose by 90%, and business page engagements increased by over 50%.”",
    name: "Sovit Manjani",
    role: "CEO, YUBHA",
    avatar:
      "https://thegrowthic.com/wp-content/uploads/2025/08/1679307473931-120x120.jpeg",
  },
  {
    id: "appurv-gupta",
    quote:
      "“I’ve worked with Growthic, though I’m quite active on all other platforms but LinkedIn is a thing with which I’m not very well comfortable with. It was a great experience and the growth hackers at Growthic know LinkedIn in and out, and helped me a lot in my LinkedIn journey.”",
    name: "Appurv Gupta",
    role: "Standup Comedian & Influencer",
    avatar:
      "https://thegrowthic.com/wp-content/uploads/2025/08/1709292965163-120x120.jpeg",
  },
  {
    id: "robert-brown",
    quote:
      "“I was very fortunate to come across Growthic’s team when looking to improve my LinkedIn content and engagement. Not only did they craft content right for my business, their strategies for increasing engagement with my connections were phenomenal.”",
    name: "Robert Brown",
    role: "BDM, BlueBox Finance UK",
    avatar:
      "https://thegrowthic.com/wp-content/uploads/2025/07/Robert-Brown-Testimonial-Growthic.jpeg",
  },
  {
    id: "anupam-roongta",
    quote:
      "“We have been using content services from Growthic for over two years now and we are very happy with the service. Growthic is creative, hardworking, and dependable, and their effort to go that extra mile shows in the results.”",
    name: "Anupam Roongta",
    role: "Ex PhonePe, Investor Education & Trainer",
    avatar:
      "https://thegrowthic.com/wp-content/uploads/2025/07/Anupam-Roongta-SEBI-Registered-Research-Analyst-120x120.png",
  },
  {
    id: "anu-lall",
    quote:
      "“Team Growthic can effectively convey the strongest of sentiment with the mildest of words and the greatest punch. Their enthusiasm is infectious and it’s fun working with them. I would recommend hiring them without a doubt.”",
    name: "Anu Lall",
    role: "Founder, YogaSmith",
    avatar:
      "https://thegrowthic.com/wp-content/uploads/2025/07/41eldNldBL-120x120.jpg",
  },
  {
    id: "gauhar-junnarkar",
    quote:
      "“Growthic’s team is an exceptional marketer. They deliver immense value in their coaching sessions. Their advice is relevant, straightforward and shows immediate results. I highly recommend Growthic if you are looking to up your presence on LinkedIn.”",
    name: "Gauhar Junnarkar",
    role: "Principal Program Manager, Microsoft",
    avatar:
      "https://thegrowthic.com/wp-content/uploads/2025/07/Gauhar-Testimonial-Growthic.webp",
  },
];

export default function Testimonials({ items }: { items?: TestimonialItem[] }) {
  const [isPaused, setIsPaused] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: headerScrollProgress } = useScroll({
    target: headerRef,
    offset: ["start 0.90", "center 0.45"],
  });

  const testimonials = useMemo(() => {
    const wpItems: Testimonial[] =
      items && items.length > 0
        ? items.map((it, idx) => ({
            id: it.id || String(idx),
            quote: it.quote,
            name: it.author,
            role: it.company ? `${it.role}, ${it.company}` : it.role,
            avatar:
              it.avatar ||
              testimonialsData[idx % testimonialsData.length]?.avatar ||
              "https://thegrowthic.com/wp-content/uploads/2025/08/1707986744417-120x120.jpeg",
          }))
        : [];

    // Use WordPress exclusively once 3+ live testimonials exist; otherwise merge curated real client proof so the marquee never repeats a single card 4x
    if (wpItems.length >= 3) return wpItems;

    const seen = new Set(wpItems.map((w) => w.name.toLowerCase()));
    const supplemented = [
      ...wpItems,
      ...testimonialsData.filter((t) => !seen.has(t.name.toLowerCase())),
    ];
    return supplemented;
  }, [items]);

  // Duplicate items into two identical sets for a mathematically seamless infinite loop
  const singleSet = [...testimonials, ...testimonials];
  const duplicatedList = [...singleSet, ...singleSet];

  return (
    <section id="testimonials" className="relative bg-white pt-24 pb-36 overflow-hidden">
      <div className="w-full max-w-[1280px] mx-auto px-5 sm:px-10">
        {/* Header Row: "Built on Trust" on Left, Scroll-Scrubbed Description on Right */}
        <div
          ref={headerRef}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-8"
        >
          <div className="space-y-2">
            <h2 className="text-[42px] sm:text-[54px] md:text-[68px] font-bold tracking-tight text-black font-sans leading-none">
              Built on{" "}
              <span className="font-inria italic font-normal text-[#2346ef]">
                Trust
              </span>
            </h2>
          </div>
          <p className="text-[17px] sm:text-[18.5px] leading-[1.6] max-w-[460px] text-left md:text-right font-normal">
            <ScrollGreyToBlackText
              text={TRUST_TAGLINE}
              progress={headerScrollProgress}
            />
          </p>
        </div>

        {/* Testimonials Body: Stacked cleanly on mobile, layered overlap on md+ */}
        <div className="relative w-full flex flex-col md:flex-row md:items-center gap-6 md:gap-0 md:h-[500px]">
          {/* LEFT / TOP: Royal Blue Brand Card (Elevated z-20, Aligned with Website Grid) */}
          <div className="relative z-20 shrink-0 w-full md:w-[350px] lg:w-[360px] h-[340px] sm:h-[380px] md:h-[500px] rounded-[16px] bg-[#1a3892] p-7 sm:p-9 flex flex-col justify-between items-center text-center text-white shadow-xl select-none">
            {/* Logo */}
            <div className="w-full flex justify-center pt-1 sm:pt-2">
              <img
                src="https://framerusercontent.com/images/zgStZXTeDHTPSru0WehArhufdaY.png?width=7079&height=1535"
                alt="GROWTHIC"
                className="w-[125px] sm:w-[135px] h-auto object-contain"
                loading="eager"
              />
            </div>

            {/* Central Headline */}
            <h4 className="text-[26px] sm:text-[31px] md:text-[35px] font-medium leading-[1.22] text-white tracking-tight max-w-[300px]">
              Trusted by 200+ brands &amp; category founders
            </h4>

            {/* Bottom Stars & Review Count */}
            <div className="space-y-2 pb-1 sm:pb-2">
              {/* 5 Solid White Stars */}
              <div className="flex items-center justify-center gap-1.5 text-white">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    className="w-5 h-5 fill-white text-white"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Review count / Client NPS */}
              <p className="text-[18px] sm:text-[20px] font-semibold text-white/95 tracking-tight">
                9.82 / 10 Client NPS
              </p>
            </div>
          </div>

          {/* RIGHT / BELOW ON MOBILE: Continuous Marquee Ticker */}
          <div
            className="relative md:absolute left-0 md:left-[270px] lg:left-[280px] right-0 md:right-[-100px] md:top-0 md:bottom-0 z-10 overflow-hidden cursor-grab active:cursor-grabbing"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
            style={{
              maskImage:
                "linear-gradient(to right, transparent 0%, black 24px, black calc(100% - 24px), transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent 0%, black 24px, black calc(100% - 24px), transparent 100%)",
            }}
          >
            <div
              data-paused={isPaused}
              className="animate-testimonial-ticker flex items-stretch gap-4 sm:gap-5 will-change-transform w-max min-h-[400px] sm:h-[440px] md:h-[500px] pl-0 md:pl-20"
            >
              {duplicatedList.map((item, index) => (
                <div
                  key={`${item.id}-${index}`}
                  className="w-[310px] sm:w-[380px] md:w-[440px] min-h-[400px] h-auto sm:h-[440px] md:h-[500px] rounded-[16px] bg-[#f7f7f7] p-6 sm:p-8 md:p-9 flex flex-col justify-between shrink-0 border border-neutral-100 hover:bg-[#f2f2f2] transition-colors duration-300 select-none"
                >
                  {/* Top Quote & Brand Blue Quote Mark */}
                  <div className="space-y-4 sm:space-y-6">
                    {/* Larger Brand-Blue Quotation Mark Icon */}
                    <div className="w-8 h-6 sm:w-10 sm:h-7">
                      <svg
                        viewBox="0 0 17 11"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full"
                      >
                        <path
                          d="M0 11V5.72C0 1.90667 2.15333 0 6.46 0L7.31 1.7C4.70333 2.04 3.4 3.06 3.4 4.76H7.14V11H0ZM9.86 11V5.72C9.86 1.90667 12.0133 0 16.32 0L17.17 1.7C14.5633 2.04 13.26 3.06 13.26 4.76H17V11H9.86Z"
                          fill="#2E5EF0"
                        />
                      </svg>
                    </div>

                    {/* Testimonial Quote */}
                    <p className="text-[18px] sm:text-[20px] md:text-[22px] font-normal leading-[1.44] text-black tracking-tight font-sans">
                      {item.quote}
                    </p>
                  </div>

                  {/* Bottom User Profile */}
                  <div className="flex items-center gap-3.5 pt-4">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-[48px] h-[48px] rounded-full object-cover shrink-0 border border-black/5"
                      loading="eager"
                    />
                    <div>
                      <p className="text-[18px] font-bold text-black leading-tight">
                        {item.name}
                      </p>
                      <p className="text-[15.5px] text-black/55 tracking-tight mt-0.5 font-normal">
                        {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
