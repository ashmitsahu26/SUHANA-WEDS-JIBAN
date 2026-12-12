"use client";

import React from "react";

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  variant: "rose" | "marigold" | "gold";
  desktopOnly?: boolean;
}

const PETALS: PetalSpec[] = [
  { id: 1, left: "4%", size: 15, duration: "15s", delay: "0s", sway: "42px", opacity: 0.55, variant: "rose" },
  { id: 2, left: "11%", size: 12, duration: "18s", delay: "-4s", sway: "-34px", opacity: 0.48, variant: "gold" },
  { id: 3, left: "19%", size: 16, duration: "13s", delay: "-8s", sway: "48px", opacity: 0.52, variant: "marigold" },
  { id: 4, left: "27%", size: 11, duration: "19s", delay: "-2s", sway: "-28px", opacity: 0.45, variant: "rose", desktopOnly: true },
  { id: 5, left: "34%", size: 14, duration: "14s", delay: "-10s", sway: "36px", opacity: 0.58, variant: "gold" },
  { id: 6, left: "43%", size: 15, duration: "17s", delay: "-6s", sway: "-44px", opacity: 0.45, variant: "rose", desktopOnly: true },
  { id: 7, left: "51%", size: 12, duration: "16s", delay: "-12s", sway: "30px", opacity: 0.5, variant: "marigold" },
  { id: 8, left: "59%", size: 16, duration: "14.5s", delay: "-3s", sway: "-38px", opacity: 0.52, variant: "rose" },
  { id: 9, left: "67%", size: 13, duration: "18.5s", delay: "-9s", sway: "40px", opacity: 0.46, variant: "gold", desktopOnly: true },
  { id: 10, left: "74%", size: 15, duration: "13.5s", delay: "-5s", sway: "-32px", opacity: 0.55, variant: "marigold" },
  { id: 11, left: "82%", size: 12, duration: "16.5s", delay: "-11s", sway: "35px", opacity: 0.48, variant: "rose" },
  { id: 12, left: "89%", size: 14, duration: "15.5s", delay: "-7s", sway: "-42px", opacity: 0.52, variant: "gold", desktopOnly: true },
  { id: 13, left: "95%", size: 15, duration: "14s", delay: "-1s", sway: "-26px", opacity: 0.5, variant: "marigold" },
];

const GRADIENT_MAP = {
  rose: "linear-gradient(135deg, #c95b6b 0%, #8e2438 100%)",
  marigold: "linear-gradient(135deg, #f3be52 0%, #d4831f 100%)",
  gold: "linear-gradient(135deg, #f7e49e 0%, #c9a145 100%)",
};

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((p) => (
        <span
          key={p.id}
          className={`animate-petal absolute -top-8 block ${
            p.desktopOnly ? "hidden md:block" : ""
          }`}
          style={
            {
              left: p.left,
              width: `${p.size}px`,
              height: `${Math.round(p.size * 1.25)}px`,
              background: GRADIENT_MAP[p.variant],
              borderRadius: "75% 15% 75% 15%",
              boxShadow: "0 4px 12px rgba(92, 17, 34, 0.14)",
              "--petal-duration": p.duration,
              "--petal-delay": p.delay,
              "--petal-sway": p.sway,
              "--petal-opacity": p.opacity,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
