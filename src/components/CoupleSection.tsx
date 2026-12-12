"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { FEATURED_PHOTOS, WEDDING_DETAILS } from "@/data/wedding";
import { CornerFiligree, GoldDivider } from "./Ornaments";

interface PersonCardProps {
  roleLabel: string;
  name: string;
  parentsLine: string;
  photoSrc: string;
  photoAlt: string;
  delay?: number;
}

function PersonCard({
  roleLabel,
  name,
  parentsLine,
  photoSrc,
  photoAlt,
  delay = 0,
}: PersonCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col items-center rounded-3xl bg-[#fffaf1]/95 px-6 py-8 sm:px-8 sm:py-10 text-center royal-card-border"
    >
      <CornerFiligree position="tl" />
      <CornerFiligree position="tr" />
      <CornerFiligree position="bl" />
      <CornerFiligree position="br" />

      <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8b6819]">
        {roleLabel}
      </span>

      {/* Scalloped Arch Portrait */}
      <div className="relative mt-5 w-52 sm:w-60 aspect-[3/4] rounded-t-full rounded-b-2xl border-2 border-[#c9a145]/75 bg-[#3a0814] p-1.5 shadow-[0_18px_40px_-10px_rgba(58,8,19,0.28)]">
        <div className="relative h-full w-full overflow-hidden rounded-t-full rounded-b-xl border border-[#f5df9c]/50">
          <Image
            src={photoSrc}
            alt={photoAlt}
            fill
            unoptimized
            className="object-cover object-top transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>

      <h3 className="mt-6 font-display text-4xl sm:text-5xl font-semibold text-[#5c1122]">
        {name}
      </h3>

      <GoldDivider className="my-3.5 max-w-[160px]" />

      <p className="max-w-xs font-display text-lg sm:text-xl leading-relaxed text-[#4b2d33]">
        {parentsLine}.
      </p>
    </motion.div>
  );
}

export function CoupleSection() {
  return (
    <section
      id="bride-and-groom"
      className="relative py-20 sm:py-28 px-4 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#8b6819]">
            The Happy Couple
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#4b0d1b]">
            Bride &amp; Groom
          </h2>
          <GoldDivider className="my-4 max-w-xs" />
          <p className="text-sm sm:text-base text-[#5d3f44] leading-relaxed">
            With the cherished blessings of their parents and loved ones, two
            beautiful journeys unite as one.
          </p>
        </motion.div>

        {/* Cards Layout */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-8 lg:gap-6">
          <PersonCard
            roleLabel="The Bride"
            name={WEDDING_DETAILS.bride.name}
            parentsLine={WEDDING_DETAILS.bride.parentsLine}
            photoSrc={FEATURED_PHOTOS.bride}
            photoAlt="Suhana surrounded by blooms"
            delay={0.05}
          />

          {/* Center Ornamental Crest */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col items-center justify-center py-2"
            aria-hidden="true"
          >
            <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-[#c9a145]/70 bg-gradient-to-br from-[#5c1122] to-[#3a0813] text-[#f5df9c] shadow-[0_12px_30px_rgba(58,8,19,0.28)]">
              <Heart className="h-6 w-6 sm:h-7 sm:w-7 fill-[#e5c670]/25 text-[#e5c670]" />
            </div>
            <span className="mt-2 font-script text-3xl text-[#8b6819]">
              Weds
            </span>
          </motion.div>

          <PersonCard
            roleLabel="The Groom"
            name={WEDDING_DETAILS.groom.name}
            parentsLine={WEDDING_DETAILS.groom.parentsLine}
            photoSrc={FEATURED_PHOTOS.groom}
            photoAlt="Portrait of Jiban"
            delay={0.15}
          />
        </div>
      </div>
    </section>
  );
}
