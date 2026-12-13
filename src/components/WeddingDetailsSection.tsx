"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Share2, CalendarPlus } from "lucide-react";
import { WEDDING_DETAILS } from "@/data/wedding";
import { CornerFiligree, GoldDivider } from "./Ornaments";

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  celebrating: boolean;
  ready: boolean;
}

const TARGET_MS = new Date(WEDDING_DETAILS.isoDateTime).getTime();

function computeCountdown(): CountdownState {
  const now = Date.now();
  const diff = TARGET_MS - now;
  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      celebrating: true,
      ready: true,
    };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, celebrating: false, ready: true };
}

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

export function buildWhatsAppShareUrl(pageUrl: string): string {
  const message = [
    "Engagement Invitation",
    "",
    `With the blessings of our families, we joyfully invite you to celebrate the engagement of ${WEDDING_DETAILS.bride.name} & ${WEDDING_DETAILS.groom.name}.`,
    "",
    `Date: ${WEDDING_DETAILS.dateDisplay}`,
    `Time: ${WEDDING_DETAILS.timeDisplay}`,
    `Venue: ${WEDDING_DETAILS.fullVenue}`,
    "",
    "Open the royal invitation:",
    pageUrl,
  ].join("\n");
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function WeddingDetailsSection() {
  const [countdown, setCountdown] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    celebrating: false,
    ready: false,
  });

  useEffect(() => {
    setCountdown(computeCountdown());
    const id = window.setInterval(() => {
      setCountdown(computeCountdown());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleDownloadCalendar = () => {
    // 14 Dec 2026 12:00 PM IST = 06:30 UTC
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Suhana and Jiban//Engagement Invitation//EN",
      "BEGIN:VEVENT",
      "UID:suhana-jiban-engagement-20261214",
      "DTSTAMP:20261201T000000Z",
      "DTSTART:20261214T063000Z",
      "DTEND:20261214T163000Z",
      `SUMMARY:Engagement of ${WEDDING_DETAILS.bride.name} & ${WEDDING_DETAILS.groom.name}`,
      `LOCATION:${WEDDING_DETAILS.fullVenue}`,
      `DESCRIPTION:With love, we invite you to the engagement of ${WEDDING_DETAILS.bride.name} (${WEDDING_DETAILS.bride.parentsLine}) and ${WEDDING_DETAILS.groom.name} (${WEDDING_DETAILS.groom.parentsLine}).`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Suhana-Jiban-Engagement.ics";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleShareWhatsApp = () => {
    const shareUrl = buildWhatsAppShareUrl(window.location.href);
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  const timeUnits = [
    { label: "Days", value: countdown.ready ? pad(countdown.days) : "--" },
    { label: "Hours", value: countdown.ready ? pad(countdown.hours) : "--" },
    { label: "Minutes", value: countdown.ready ? pad(countdown.minutes) : "--" },
    { label: "Seconds", value: countdown.ready ? pad(countdown.seconds) : "--" },
  ];

  return (
    <section
      id="engagement-details"
      className="relative py-20 sm:py-28 px-4 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#8b6819]">
            Save The Date
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#4b0d1b]">
            The Engagement Celebration
          </h2>
          <GoldDivider className="my-4 max-w-xs" />
        </motion.div>

        {/* Live Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="mt-10"
        >
          {countdown.celebrating ? (
            <div className="mx-auto max-w-xl rounded-2xl border border-[#c9a145]/60 bg-gradient-to-r from-[#5c1122] via-[#74162b] to-[#5c1122] px-6 py-6 text-center text-[#f8e6ad] shadow-xl">
              <p className="font-display text-2xl sm:text-3xl italic">
                The Engagement Celebration Has Begun
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-[#e5c670]">
                {WEDDING_DETAILS.dateDisplay} &bull; {WEDDING_DETAILS.fullVenue}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-2xl mx-auto">
              {timeUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="relative flex flex-col items-center justify-center rounded-2xl border border-[#c9a145]/60 bg-gradient-to-b from-[#5e1223] to-[#3a0713] py-4 sm:py-6 px-2 text-center shadow-[0_18px_40px_-12px_rgba(58,8,19,0.45)]"
                >
                  <span className="font-display text-3xl sm:text-5xl font-semibold tabular-nums text-gold-foil-light">
                    {unit.value}
                  </span>
                  <span className="mt-1.5 text-[10px] sm:text-xs font-medium uppercase tracking-[0.22em] text-[#f5df9c]/85">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Royal Wedding Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative mt-12 rounded-3xl bg-[#fffaf1]/95 px-6 py-10 sm:px-12 sm:py-14 text-center royal-card-border"
        >
          <CornerFiligree position="tl" />
          <CornerFiligree position="tr" />
          <CornerFiligree position="bl" />
          <CornerFiligree position="br" />

          <span className="inline-block rounded-full border border-[#c9a145]/45 bg-[#fbf4e4] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7b1e32]">
            Engagement Ceremony
          </span>

          <h3 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#4b0d1b]">
            {WEDDING_DETAILS.bride.name} &amp; {WEDDING_DETAILS.groom.name}
          </h3>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 text-center">
            <div className="flex flex-col items-center rounded-2xl border border-[#c9a145]/30 bg-[#fbf6ec]/80 px-5 py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5c1122] text-[#f5df9c] shadow-md">
                <Calendar className="h-5 w-5" />
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8b6819]">
                Date
              </p>
              <p className="mt-1.5 font-display text-2xl font-semibold text-[#3f141e]">
                {WEDDING_DETAILS.dateDisplay}
              </p>
              <p className="mt-0.5 text-xs text-[#6d4b52]">
                {WEDDING_DETAILS.dayDisplay}
              </p>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-[#c9a145]/30 bg-[#fbf6ec]/80 px-5 py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5c1122] text-[#f5df9c] shadow-md">
                <Clock className="h-5 w-5" />
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8b6819]">
                Time
              </p>
              <p className="mt-1.5 font-display text-2xl font-semibold text-[#3f141e]">
                {WEDDING_DETAILS.timeDisplay}
              </p>
              <p className="mt-0.5 text-xs text-[#6d4b52]">Celebration Begins</p>
            </div>

            <div className="flex flex-col items-center rounded-2xl border border-[#c9a145]/30 bg-[#fbf6ec]/80 px-5 py-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#5c1122] text-[#f5df9c] shadow-md">
                <MapPin className="h-5 w-5" />
              </div>
              <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#8b6819]">
                Venue
              </p>
              <p className="mt-1.5 font-display text-2xl font-semibold text-[#3f141e]">
                {WEDDING_DETAILS.venueName}
              </p>
              <p className="mt-0.5 text-sm font-medium text-[#6d4b52]">
                {WEDDING_DETAILS.venueCity}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={WEDDING_DETAILS.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-sheen inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5c1122] via-[#7a192e] to-[#5c1122] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#f8e6ad] shadow-[0_12px_28px_rgba(92,17,34,0.28)] transition hover:scale-[1.02]"
            >
              <MapPin className="h-4 w-4 text-[#e5c670]" />
              View Venue Map
            </a>

            <button
              type="button"
              onClick={handleDownloadCalendar}
              className="inline-flex items-center gap-2 rounded-full border border-[#c9a145]/70 bg-[#fbf5e7] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#5c1122] transition hover:bg-[#f4e7cb] cursor-pointer"
            >
              <CalendarPlus className="h-4 w-4 text-[#9d7421]" />
              Save to Calendar
            </button>

            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="inline-flex items-center gap-2 rounded-full border border-[#c9a145]/70 bg-[#fbf5e7] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-[#5c1122] transition hover:bg-[#f4e7cb] cursor-pointer"
            >
              <Share2 className="h-4 w-4 text-[#9d7421]" />
              Share on WhatsApp
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
