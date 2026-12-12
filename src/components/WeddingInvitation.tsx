"use client";

import React, { useEffect, useRef, useState } from "react";
import { PalaceDoors } from "./PalaceDoors";
import { FloatingPetals } from "./FloatingPetals";
import { MusicPlayer } from "./MusicPlayer";
import { HeroSection } from "./HeroSection";
import { CoupleSection } from "./CoupleSection";
import { GallerySection } from "./GallerySection";
import { WeddingDetailsSection } from "./WeddingDetailsSection";
import { FinaleSection } from "./FinaleSection";

export function WeddingInvitation() {
  const [doorsVisible, setDoorsVisible] = useState(true);
  const [doorsOpened, setDoorsOpened] = useState(false);

  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Lock body scroll while palace doors cover the viewport
  useEffect(() => {
    if (doorsVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [doorsVisible]);

  const handleOpenStart = () => {
    setMusicPlaying(true);
    setMusicMuted(false);

    // Trigger playback synchronously inside the user gesture for mobile WebViews
    const audio = audioRef.current;
    if (audio) {
      audio.muted = false;
      audio.volume = 0.08;
      audio.play().catch(() => {
        // Fallback handled by MusicPlayer useEffect
      });
    }
  };

  const handleOpenComplete = () => {
    setDoorsVisible(false);
    setDoorsOpened(true);
  };

  const handleToggleMute = () => {
    if (!musicPlaying) {
      setMusicPlaying(true);
      setMusicMuted(false);
      audioRef.current?.play().catch(() => {});
      return;
    }
    setMusicMuted((prev) => !prev);
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* 3D Animated Palace Doors Opening */}
      <PalaceDoors
        visible={doorsVisible}
        onOpenStart={handleOpenStart}
        onOpenComplete={handleOpenComplete}
      />

      {/* Ambient Floating Rose, Marigold & Gold Petals */}
      <FloatingPetals />

      {/* Persistent Soft Instrumental Music Toggle */}
      <MusicPlayer
        audioRef={audioRef}
        isPlaying={musicPlaying}
        isMuted={musicMuted}
        onToggleMute={handleToggleMute}
        visible={!doorsVisible}
      />

      {/* Cinematic Wedding Film Chapters */}
      <main>
        <HeroSection doorsOpened={doorsOpened} />
        <CoupleSection />
        <GallerySection />
        <WeddingDetailsSection />
        <FinaleSection />
      </main>
    </div>
  );
}
