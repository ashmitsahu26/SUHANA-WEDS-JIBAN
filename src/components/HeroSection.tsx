"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, MapPin, Calendar } from "lucide-react";
import { FEATURED_PHOTOS, WEDDING_DETAILS } from "@/data/wedding";
import { GoldDivider, MandalaWatermark } from "./Ornaments";

interface HeroSectionProps {
  doorsOpened: boolean;
}

export function HeroSection({ doorsOpened }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-4 pt-10 pb-10 sm:px-8"
    >
      {/* Ambient Royal Mandalas */}
      <div className="pointer-events-none absolute -top-28 -left-28 h-72 w-72 sm:h-96 sm:w-96 opacity-35">
        <MandalaWatermark className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute -bottom-28 -right-28 h-72 w-72 sm:h-96 sm:w-96 opacity-35">
        <MandalaWatermark className="h-full w-full" />
      </div>

      <motion.div
        style={{ y: textY, opacity: sectionOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center"
      >
        {/* Sacred Invocation & Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={doorsOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="flex flex-col items-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#c9a145]/45 bg-[#fffaf0]/80 px-4 py-1.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.3em] text-[#7b1e32] shadow-sm">
            Engagement Celebration
          </span>
          <p className="mt-4 font-display text-base sm:text-lg italic tracking-wide text-[#5d3f44]">
            Together with the blessings of our families
          </p>
        </motion.div>

        {/* Couple Names */}
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          animate={doorsOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 1.0, delay: 0.3 }}
          className="mt-2 font-display text-5xl sm:text-6xl md:text-7xl font-semibold tracking-wide text-gold-foil leading-[1.06]"
        >
          {WEDDING_DETAILS.bride.name}{" "}
          <span className="font-script text-4xl sm:text-5xl md:text-6xl font-normal text-[#7b1e32] px-1">
            &amp;
          </span>{" "}
          {WEDDING_DETAILS.groom.name}
        </motion.h2>

        <GoldDivider className="my-4 sm:my-5 max-w-xs sm:max-w-md" />

        {/* Mughal Arch Hero Photograph */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={
            doorsOpened ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }
          }
          transition={{ duration: 1.15, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-1 w-full max-w-lg sm:max-w-xl"
        >
          {/* Outer Gold Glow Halo */}
          <div
            className="pointer-events-none absolute -inset-3 rounded-t-[200px] rounded-b-3xl bg-gradient-to-b from-[#e5c670]/35 via-[#c9a145]/12 to-transparent blur-xl"
            aria-hidden="true"
          />

          <div className="relative overflow-hidden rounded-t-[180px] sm:rounded-t-[240px] rounded-b-3xl border-[2px] border-[#c9a145]/65 bg-[#3a0814] p-2 sm:p-3 shadow-[0_28px_70px_-15px_rgba(58,8,19,0.35)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-t-[170px] sm:rounded-t-[230px] rounded-b-2xl border border-[#f5df9c]/45">
              <motion.div
                style={{ y: photoY }}
                animate={
                  doorsOpened
                    ? { scale: [1, 1.06] }
                    : { scale: 1 }
                }
                transition={{
                  duration: 16,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
                className="relative h-full w-full"
              >
                <Image
                  src={FEATURED_PHOTOS.hero}
                  alt="Suhana and Jiban beneath heritage arches"
                  fill
                  priority
                  unoptimized
                  className="object-cover object-center"
                />
              </motion.div>

              {/* Soft Royal Bottom Vignette */}
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2b050e]/85 via-[#2b050e]/30 to-transparent"
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-3 px-4 text-center">
                <p className="font-display text-sm sm:text-base italic tracking-wider text-[#f8e6ad]/95">
                  Two hearts, one timeless promise
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Wedding Date & Venue Pill */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={doorsOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:gap-5 rounded-2xl sm:rounded-full border border-[#c9a145]/50 bg-[#fffaf1]/90 px-5 py-2.5 text-xs sm:text-sm text-[#4a212a] shadow-[0_12px_30px_rgba(92,17,34,0.08)] backdrop-blur-sm"
        >
          <span className="inline-flex items-center gap-2 font-medium">
            <Calendar className="h-4 w-4 text-[#9d7421]" />
            {WEDDING_DETAILS.dateDisplay} &bull; {WEDDING_DETAILS.timeDisplay}
          </span>
          <span className="hidden sm:inline text-[#c9a145]" aria-hidden="true">
            |
          </span>
          <span className="inline-flex items-center gap-2 font-medium">
            <MapPin className="h-4 w-4 text-[#7b1e32]" />
            {WEDDING_DETAILS.fullVenue}
          </span>
        </motion.div>

        {/* Scroll Cue */}
        <motion.a
          href="#the-couple"
          initial={{ opacity: 0 }}
          animate={doorsOpened ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-5 inline-flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.26em] text-[#7b1e32]/80 hover:text-[#5c1122] transition-colors"
        >
          <span>Begin the Celebration</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="h-4 w-4 text-[#b8892b]" />
          </motion.span>
        </motion.a>
      </motion.div>
    </section>
  );
}
