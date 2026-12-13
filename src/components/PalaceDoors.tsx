"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { WEDDING_DETAILS } from "@/data/wedding";
import { GoldDivider, MandalaWatermark, RoyalCrest } from "./Ornaments";

interface PalaceDoorsProps {
  visible: boolean;
  onOpenStart: () => void;
  onOpenComplete: () => void;
}

function DoorLeafPanel({ side }: { side: "left" | "right" }) {
  const isLeft = side === "left";

  return (
    <div
      className={`relative h-full w-full overflow-hidden border-[#d4af37]/50 ${
        isLeft ? "border-r-2" : "border-l-2"
      }`}
      style={{
        background:
          "linear-gradient(160deg, #5c1022 0%, #3d0815 48%, #28040d 100%)",
        boxShadow: isLeft
          ? "inset -18px 0 40px rgba(0,0,0,0.45), inset 0 0 60px rgba(212,175,55,0.08)"
          : "inset 18px 0 40px rgba(0,0,0,0.45), inset 0 0 60px rgba(212,175,55,0.08)",
      }}
    >
      {/* Subtle Silk Damask Sheen */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 35%, rgba(229,198,112,0.28), transparent 65%)",
        }}
      />

      {/* Outer Gold Frame inside Door Leaf */}
      <div
        className={`pointer-events-none absolute inset-3 sm:inset-5 border border-[#e5c670]/45 ${
          isLeft ? "rounded-tl-[80px] sm:rounded-tl-[130px]" : "rounded-tr-[80px] sm:rounded-tr-[130px]"
        }`}
      >
        <div
          className={`absolute inset-2 border border-[#e5c670]/25 ${
            isLeft
              ? "rounded-tl-[70px] sm:rounded-tl-[120px]"
              : "rounded-tr-[70px] sm:rounded-tr-[120px]"
          }`}
        />
      </div>

      {/* Carved Mughal Arch Inlay SVG */}
      <svg
        viewBox="0 0 300 600"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`goldGrad-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9e7621" />
            <stop offset="50%" stopColor="#f6e099" />
            <stop offset="100%" stopColor="#b8892b" />
          </linearGradient>
        </defs>

        {/* Upper Scalloped Arch Panel */}
        <path
          d={
            isLeft
              ? "M42 290 V135 C42 75 95 45 150 45 C205 45 258 75 258 135 V290 Z"
              : "M42 290 V135 C42 75 95 45 150 45 C205 45 258 75 258 135 V290 Z"
          }
          fill="rgba(25, 3, 8, 0.28)"
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="1.6"
        />
        <path
          d="M58 278 V142 C58 92 102 64 150 64 C198 64 242 92 242 142 V278 Z"
          fill="none"
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="0.9"
          strokeDasharray="4 4"
        />

        {/* Lower Carved Panel */}
        <rect
          x="42"
          y="322"
          width="216"
          height="226"
          rx="12"
          fill="rgba(25, 3, 8, 0.28)"
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="1.5"
        />
        <rect
          x="56"
          y="336"
          width="188"
          height="198"
          rx="8"
          fill="none"
          stroke={`url(#goldGrad-${side})`}
          strokeWidth="0.8"
          strokeDasharray="3 4"
        />

        {/* Brass/Gold Studs along inner edge */}
        {[110, 190, 270, 360, 440, 520].map((y) => (
          <circle
            key={y}
            cx={isLeft ? 284 : 16}
            cy={y}
            r="3.2"
            fill={`url(#goldGrad-${side})`}
          />
        ))}
      </svg>

      {/* Half Mandala on Door Seam */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          isLeft ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"
        } w-56 h-56 sm:w-80 sm:h-80 opacity-65`}
      >
        <MandalaWatermark light className="h-full w-full" />
      </div>

      {/* Ornate Golden Door Ring Handle */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          isLeft ? "right-4 sm:right-8" : "left-4 sm:left-8"
        } flex flex-col items-center gap-1`}
      >
        <div className="h-5 w-5 rounded-full border-2 border-[#f2d680] bg-[#4a0b1a] shadow-[0_0_16px_rgba(229,198,112,0.5)]" />
        <div className="h-9 w-9 sm:h-11 sm:w-11 rounded-full border-[3px] border-[#e5c670] shadow-[0_6px_18px_rgba(0,0,0,0.45)]" />
      </div>
    </div>
  );
}

export function PalaceDoors({
  visible,
  onOpenStart,
  onOpenComplete,
}: PalaceDoorsProps) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    onOpenStart();
    window.setTimeout(() => {
      onOpenComplete();
    }, 2050);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="palace-doors-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
          className="fixed inset-0 z-50 palace-perspective overflow-hidden bg-[#fbf7f0]/15 select-none"
          role="dialog"
          aria-modal="true"
          aria-label="Royal Engagement Invitation Entrance"
        >
          {/* Golden Warm Light Bloom behind doors as they part */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={
              opening
                ? { opacity: [0, 0.95, 0], scale: [0.7, 1.4, 2.2] }
                : { opacity: 0 }
            }
            transition={{ duration: 1.9, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(255, 244, 198, 0.92) 0%, rgba(229, 198, 112, 0.45) 35%, transparent 72%)",
            }}
          />

          {/* Doors Grid */}
          <div className="relative flex h-full w-full preserve-3d">
            {/* Left 3D Palace Door */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={opening ? { rotateY: -108 } : { rotateY: 0 }}
              transition={{
                duration: 2.0,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: "left center" }}
              className="relative h-full w-1/2 preserve-3d shadow-2xl"
            >
              <DoorLeafPanel side="left" />
            </motion.div>

            {/* Right 3D Palace Door */}
            <motion.div
              initial={{ rotateY: 0 }}
              animate={opening ? { rotateY: 108 } : { rotateY: 0 }}
              transition={{
                duration: 2.0,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{ transformOrigin: "right center" }}
              className="relative h-full w-1/2 preserve-3d shadow-2xl"
            >
              <DoorLeafPanel side="right" />
            </motion.div>
          </div>

          {/* Center Wax Seal & Call-to-Action */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={
              opening
                ? { opacity: 0, scale: 0.88, y: -12 }
                : { opacity: 1, scale: 1, y: 0 }
            }
            transition={{ duration: 0.48, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
          >
            <div className="pointer-events-auto relative flex max-w-md flex-col items-center rounded-3xl border border-[#e5c670]/45 bg-[#2a040e]/82 px-7 py-9 sm:px-10 sm:py-11 backdrop-blur-md shadow-[0_28px_80px_rgba(0,0,0,0.65)]">
              <RoyalCrest size="md" dark />

              <p className="mt-5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.34em] text-[#e5c670]">
                Engagement Invitation
              </p>

              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-wide text-gold-foil-light">
                {WEDDING_DETAILS.bride.name}{" "}
                <span className="font-script text-3xl sm:text-4xl text-[#f5df9c]">
                  &amp;
                </span>{" "}
                {WEDDING_DETAILS.groom.name}
              </h1>

              <GoldDivider dark className="my-4 max-w-[220px]" />

              <p className="font-display text-lg sm:text-xl italic text-[#fbf7f0]/90">
                {WEDDING_DETAILS.dateDisplay} &bull; {WEDDING_DETAILS.venueCity}
              </p>

              <p className="mt-2 text-xs sm:text-sm text-[#f4dfaa]/75">
                With the blessings of our families
              </p>

              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-gold-sheen mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#fce8a6]/75 bg-gradient-to-r from-[#b8892b] via-[#e5c670] to-[#b8892b] px-8 py-3.5 text-sm sm:text-base font-semibold uppercase tracking-[0.2em] text-[#2e050f] shadow-[0_12px_36px_rgba(229,198,112,0.42)] transition-shadow hover:shadow-[0_14px_44px_rgba(229,198,112,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#fce8a6] cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#4a0b1a]" />
                Open Invitation
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
