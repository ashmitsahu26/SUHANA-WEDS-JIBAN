"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
  X,
} from "lucide-react";
import { WEDDING_PHOTOS, WeddingPhoto } from "@/data/wedding";
import { GoldDivider } from "./Ornaments";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [lightboxPhoto, setLightboxPhoto] = useState<WeddingPhoto | null>(null);

  const total = WEDDING_PHOTOS.length;
  const activePhoto = WEDDING_PHOTOS[activeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (!isPlaying || lightboxPhoto) return;
    const timer = window.setInterval(() => {
      goNext();
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPlaying, lightboxPhoto, goNext]);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxPhoto(null);
      if (e.key === "ArrowRight") {
        const idx = WEDDING_PHOTOS.findIndex((p) => p.id === lightboxPhoto.id);
        setLightboxPhoto(WEDDING_PHOTOS[(idx + 1) % total]);
      }
      if (e.key === "ArrowLeft") {
        const idx = WEDDING_PHOTOS.findIndex((p) => p.id === lightboxPhoto.id);
        setLightboxPhoto(WEDDING_PHOTOS[(idx - 1 + total) % total]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto, total]);

  const stepLightbox = (dir: 1 | -1) => {
    if (!lightboxPhoto) return;
    const idx = WEDDING_PHOTOS.findIndex((p) => p.id === lightboxPhoto.id);
    setLightboxPhoto(WEDDING_PHOTOS[(idx + dir + total) % total]);
  };

  return (
    <section
      id="gallery"
      className="relative bg-royal-maroon py-20 sm:py-28 px-4 sm:px-8 text-[#fbf7f0] overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-[#e5c670]">
            Cherished Memories
          </p>
          <h2 className="mt-2 font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-gold-foil-light">
            Our Story in Frames
          </h2>
          <GoldDivider dark className="my-4 max-w-xs" />
          <p className="text-sm sm:text-base text-[#f7ebd1]/80 leading-relaxed">
            Moments of laughter, quiet conversations, and warmth leading up to
            forever.
          </p>
        </motion.div>

        {/* Featured Cinematic Slideshow Theater */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="mt-12 rounded-3xl border border-[#e5c670]/45 bg-[#2a040d]/85 p-3 sm:p-5 shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
        >
          <div className="relative h-[420px] sm:h-[520px] md:h-[580px] w-full overflow-hidden rounded-2xl border border-[#e5c670]/30 bg-[#1a0208]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-full w-full"
              >
                {/* Ambient blurred backdrop so portrait & landscape photos fill theater cleanly without cropping */}
                <Image
                  src={activePhoto.src}
                  alt=""
                  fill
                  unoptimized
                  aria-hidden="true"
                  className="object-cover scale-110 blur-2xl opacity-35"
                />

                {/* Original-quality uncropped foreground frame */}
                <motion.div
                  animate={{ scale: [1, 1.04] }}
                  transition={{ duration: 5.5, ease: "easeOut" }}
                  className="relative h-full w-full flex items-center justify-center p-2 sm:p-4"
                >
                  <div className="relative h-full w-full max-w-3xl">
                    <Image
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      fill
                      unoptimized
                      className="object-contain drop-shadow-[0_18px_40px_rgba(0,0,0,0.6)]"
                    />
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Bottom Overlay Caption & Controls */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#190207]/95 via-[#190207]/55 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-6">
              <div>
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-[#e5c670]">
                  Frame {activeIndex + 1} of {total}
                </p>
                <p className="mt-1 font-display text-xl sm:text-2xl italic text-[#fbf7f0]">
                  {activePhoto.caption}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5c670]/50 bg-[#3a0814]/85 text-[#f8e6ad] transition hover:bg-[#5c1122] cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4 ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(activePhoto)}
                  aria-label="View full photo"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5c670]/50 bg-[#3a0814]/85 text-[#f8e6ad] transition hover:bg-[#5c1122] cursor-pointer"
                >
                  <Expand className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#e5c670]/50 bg-[#2e050f]/75 text-[#f8e6ad] backdrop-blur-sm transition hover:bg-[#5c1122] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-[#e5c670]/50 bg-[#2e050f]/75 text-[#f8e6ad] backdrop-blur-sm transition hover:bg-[#5c1122] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Thumbnail Strip */}
          <div className="mt-4 flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto pb-1">
            {WEDDING_PHOTOS.map((photo, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select frame ${idx + 1}: ${photo.caption}`}
                  className={`relative h-14 w-14 sm:h-16 sm:w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all cursor-pointer ${
                    selected
                      ? "border-[#f5df9c] scale-105 shadow-[0_0_16px_rgba(229,198,112,0.5)]"
                      : "border-[#e5c670]/25 opacity-60 hover:opacity-95"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    unoptimized
                    className="object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Curated Moments Photo Grid (balanced 6-column desktop / 2-column mobile grid) */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-6 gap-3.5 sm:gap-5">
          {[
            ...WEDDING_PHOTOS.filter((p) => p.orientation === "landscape"),
            ...WEDDING_PHOTOS.filter((p) => p.orientation === "portrait"),
          ].map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: (index % 3) * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl border border-[#e5c670]/40 bg-[#2a040d] text-left shadow-lg transition hover:border-[#f5df9c] cursor-pointer ${
                photo.orientation === "landscape"
                  ? "col-span-2 lg:col-span-3 aspect-[16/10]"
                  : "col-span-1 lg:col-span-2 aspect-[3/4]"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                unoptimized
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#21030a]/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-3 sm:p-4">
                <span className="font-display text-base sm:text-lg italic text-[#fbf7f0]">
                  {photo.caption}
                </span>
                <Expand className="h-4 w-4 text-[#e5c670] opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#180207]/95 p-4 backdrop-blur-md"
            onClick={() => setLightboxPhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.caption}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close photo"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#e5c670]/50 bg-[#3a0814] text-[#f8e6ad] hover:bg-[#5c1122] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#e5c670]/50 bg-[#3a0814] text-[#f8e6ad] hover:bg-[#5c1122] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={lightboxPhoto.id}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[86vh] max-w-4xl flex-col items-center"
            >
              <div className="relative h-[72vh] w-[86vw] max-w-4xl">
                <Image
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>
              <p className="mt-3 font-display text-xl sm:text-2xl italic text-[#f8e6ad]">
                {lightboxPhoto.caption}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                stepLightbox(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-[#e5c670]/50 bg-[#3a0814] text-[#f8e6ad] hover:bg-[#5c1122] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
