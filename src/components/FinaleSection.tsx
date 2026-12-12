"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FEATURED_PHOTOS, WEDDING_DETAILS } from "@/data/wedding";
import {
  CornerFiligree,
  GoldDivider,
  MandalaWatermark,
  RoyalCrest,
} from "./Ornaments";

export function FinaleSection() {

  return (
    <footer className="relative bg-royal-maroon py-24 sm:py-32 px-4 sm:px-8 text-[#fbf7f0] overflow-hidden">
      {/* Decorative Mandala */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] sm:h-[600px] sm:w-[600px] opacity-20">
        <MandalaWatermark light className="h-full w-full" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9 }}
        className="relative z-10 mx-auto max-w-3xl rounded-3xl border border-[#e5c670]/45 bg-[#2a040d]/82 px-6 py-12 sm:px-12 sm:py-16 text-center backdrop-blur-md shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
      >
        <CornerFiligree position="tl" light />
        <CornerFiligree position="tr" light />
        <CornerFiligree position="bl" light />
        <CornerFiligree position="br" light />

        <RoyalCrest size="md" dark />

        {/* Couple Evening Fireside Vignette */}
        <div className="mx-auto mt-7 w-full max-w-md overflow-hidden rounded-2xl border border-[#e5c670]/50 p-1.5 bg-[#3c0815]">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl">
            <Image
              src={FEATURED_PHOTOS.finale}
              alt="Suhana and Jiban beside a warm evening fire"
              fill
              unoptimized
              className="object-cover object-center"
            />
          </div>
        </div>

        <p className="mt-8 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#e5c670]">
          Seeking Your Warm Presence &amp; Blessings
        </p>

        <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-semibold italic text-gold-foil-light">
          With love, we invite you
        </h2>

        <GoldDivider dark className="my-5 max-w-xs" />

        <p className="mx-auto max-w-xl font-display text-lg sm:text-2xl leading-relaxed text-[#fbf7f0]/90">
          Your presence, prayers, and warmth will make this auspicious occasion
          truly unforgettable for{" "}
          <span className="text-[#f5df9c] font-semibold">
            {WEDDING_DETAILS.bride.name}
          </span>{" "}
          &amp;{" "}
          <span className="text-[#f5df9c] font-semibold">
            {WEDDING_DETAILS.groom.name}
          </span>
          .
        </p>

        <div className="mt-6 space-y-1.5 text-sm sm:text-base text-[#f4dfaa]/85">
          <p>
            {WEDDING_DETAILS.bride.mother} &amp; {WEDDING_DETAILS.bride.father}
          </p>
          <p>
            {WEDDING_DETAILS.groom.mother} &amp; {WEDDING_DETAILS.groom.father}
          </p>
        </div>

        <p className="mt-6 text-xs sm:text-sm uppercase tracking-[0.22em] text-[#e5c670]">
          {WEDDING_DETAILS.dateDisplay} &bull; {WEDDING_DETAILS.timeDisplay} &bull;{" "}
          {WEDDING_DETAILS.fullVenue}
        </p>
      </motion.div>
    </footer>
  );
}
