"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

interface MusicPlayerProps {
  audioRef: React.RefObject<HTMLAudioElement | null>;
  isPlaying: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  visible: boolean;
}

export function MusicPlayer({
  audioRef,
  isPlaying,
  isMuted,
  onToggleMute,
  visible,
}: MusicPlayerProps) {
  const fadeIntervalRef = useRef<number | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeIntervalRef.current) {
      window.clearInterval(fadeIntervalRef.current);
    }

    if (isPlaying && !isMuted) {
      audio.muted = false;
      if (audio.paused) {
        audio.volume = 0.08;
        audio
          .play()
          .then(() => {
            fadeIntervalRef.current = window.setInterval(() => {
              if (!audioRef.current) return;
              if (audioRef.current.volume < 0.52) {
                audioRef.current.volume = Math.min(
                  0.55,
                  audioRef.current.volume + 0.06
                );
              } else if (fadeIntervalRef.current) {
                window.clearInterval(fadeIntervalRef.current);
              }
            }, 110);
          })
          .catch(() => {
            // Browser blocked playback before direct interaction
          });
      } else if (audio.volume < 0.52) {
        fadeIntervalRef.current = window.setInterval(() => {
          if (!audioRef.current) return;
          if (audioRef.current.volume < 0.52) {
            audioRef.current.volume = Math.min(
              0.55,
              audioRef.current.volume + 0.06
            );
          } else if (fadeIntervalRef.current) {
            window.clearInterval(fadeIntervalRef.current);
          }
        }, 110);
      }
    } else {
      audio.muted = true;
    }

    return () => {
      if (fadeIntervalRef.current) {
        window.clearInterval(fadeIntervalRef.current);
      }
    };
  }, [audioRef, isPlaying, isMuted]);

  const active = isPlaying && !isMuted;

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/wedding-song.mp3"
        loop
        preload="auto"
        playsInline
      />

      {visible && (
        <motion.button
          type="button"
          onClick={onToggleMute}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          aria-label={
            active ? "Mute background music" : "Unmute background music"
          }
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5 rounded-full border border-[#e5c670]/65 bg-[#3a0814]/92 px-4 py-2.5 text-xs font-medium tracking-wider text-[#f8e6ad] shadow-[0_12px_32px_rgba(35,4,12,0.45)] backdrop-blur-md transition hover:border-[#f7e29c] hover:bg-[#4e0d1d] cursor-pointer"
        >
          {active ? (
            <Volume2 className="h-4 w-4 text-[#e5c670]" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#e5c670]/75" />
          )}

          <span className="hidden sm:inline uppercase text-[11px] tracking-[0.16em]">
            {active ? "Music On" : "Unmute Music"}
          </span>

          {/* Animated Equalizer Bars */}
          <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
            {[0.6, 1, 0.75, 0.9].map((heightRatio, idx) => (
              <motion.span
                key={idx}
                className="w-0.5 rounded-full bg-[#e5c670]"
                animate={
                  active
                    ? {
                        height: [
                          "4px",
                          `${Math.round(heightRatio * 14)}px`,
                          "5px",
                        ],
                      }
                    : { height: "4px" }
                }
                transition={
                  active
                    ? {
                        duration: 0.75 + idx * 0.14,
                        repeat: Infinity,
                        repeatType: "reverse",
                        ease: "easeInOut",
                      }
                    : { duration: 0.2 }
                }
              />
            ))}
          </span>
        </motion.button>
      )}
    </>
  );
}
