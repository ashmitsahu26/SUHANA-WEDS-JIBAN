"use client";

import React from "react";

export function GoldDivider({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  const stroke = dark ? "#E5C670" : "#B8892B";
  const lineClass = dark
    ? "from-transparent via-[#E5C670]/60 to-[#E5C670]/80"
    : "from-transparent via-[#C9A145]/55 to-[#C9A145]/80";

  return (
    <div
      className={`flex items-center justify-center gap-3 w-full max-w-md mx-auto ${className}`}
      aria-hidden="true"
    >
      <div className={`h-px flex-1 bg-gradient-to-r ${lineClass}`} />
      <svg
        width="44"
        height="22"
        viewBox="0 0 44 22"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M22 2C24.5 6.5 28 8 32 11C28 14 24.5 15.5 22 20C19.5 15.5 16 14 12 11C16 8 19.5 6.5 22 2Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={stroke}
          fillOpacity="0.16"
        />
        <circle cx="22" cy="11" r="2.2" fill={stroke} />
        <path
          d="M2 11H10M34 11H42"
          stroke={stroke}
          strokeWidth="1"
          strokeLinecap="round"
        />
        <circle cx="8" cy="11" r="1.3" fill={stroke} />
        <circle cx="36" cy="11" r="1.3" fill={stroke} />
      </svg>
      <div className={`h-px flex-1 bg-gradient-to-l ${lineClass}`} />
    </div>
  );
}

export function MandalaWatermark({
  className = "",
  light = false,
}: {
  className?: string;
  light?: boolean;
}) {
  const color = light ? "#F5DF9C" : "#B8892B";

  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke={color} strokeWidth="0.7" opacity="0.42">
        <circle cx="100" cy="100" r="94" strokeDasharray="3 4" />
        <circle cx="100" cy="100" r="78" />
        <circle cx="100" cy="100" r="56" strokeDasharray="2 3" />
        <circle cx="100" cy="100" r="32" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30;
          return (
            <g key={i} transform={`rotate(${angle} 100 100)`}>
              <path d="M100 22 C108 42, 108 58, 100 72 C92 58, 92 42, 100 22 Z" />
              <path d="M100 6 C104 14, 104 18, 100 22 C96 18, 96 14, 100 6 Z" />
              <circle cx="100" cy="14" r="1.2" fill={color} />
            </g>
          );
        })}
      </g>
    </svg>
  );
}

export function CornerFiligree({
  position,
  light = false,
}: {
  position: "tl" | "tr" | "bl" | "br";
  light?: boolean;
}) {
  const color = light ? "#E5C670" : "#C9A145";
  const rotateMap = {
    tl: "rotate(0)",
    tr: "rotate(90)",
    br: "rotate(180)",
    bl: "rotate(270)",
  };
  const posClass = {
    tl: "top-3 left-3",
    tr: "top-3 right-3",
    bl: "bottom-3 left-3",
    br: "bottom-3 right-3",
  };

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      className={`pointer-events-none absolute ${posClass[position]} opacity-70`}
      style={{ transform: rotateMap[position] }}
      aria-hidden="true"
    >
      <path
        d="M4 38V14C4 8.5 8.5 4 14 4H38"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M9 32V15C9 11.7 11.7 9 15 9H32"
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeDasharray="2 2"
      />
      <path
        d="M4 14C8 14 14 8 14 4"
        stroke={color}
        strokeWidth="1.2"
        fill={color}
        fillOpacity="0.15"
      />
      <circle cx="14" cy="14" r="2" fill={color} />
    </svg>
  );
}

export function RoyalCrest({
  size = "md",
  dark = true,
}: {
  size?: "sm" | "md" | "lg";
  dark?: boolean;
}) {
  const dims =
    size === "lg"
      ? "h-24 w-24 text-2xl"
      : size === "sm"
      ? "h-14 w-14 text-base"
      : "h-20 w-20 text-xl";

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full ${dims} ${
        dark
          ? "bg-gradient-to-br from-[#6d1629] to-[#360712] border border-[#e5c670]/70 shadow-[0_10px_35px_rgba(40,4,12,0.45)]"
          : "bg-gradient-to-br from-[#fffaf0] to-[#f2e4c7] border border-[#c9a145]/70 shadow-[0_10px_30px_rgba(139,104,25,0.18)]"
      }`}
    >
      <span
        className="pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-[#e5c670]/50"
        aria-hidden="true"
      />
      <span
        className={`font-display font-semibold tracking-wider ${
          dark ? "text-[#f8e6ad]" : "text-[#631426]"
        }`}
      >
        S <span className="font-script text-[#d4af37]">&amp;</span> J
      </span>
    </div>
  );
}
