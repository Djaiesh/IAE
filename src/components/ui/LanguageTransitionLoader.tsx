"use client";

import React from "react";
import Image from "next/image";
import { LanguageOption } from "@/lib/i18n";

interface LanguageTransitionLoaderProps {
  isVisible: boolean;
  targetLanguage: LanguageOption | null;
}

export function LanguageTransitionLoader({
  isVisible,
  targetLanguage,
}: LanguageTransitionLoaderProps) {
  if (!isVisible || !targetLanguage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Translating content to ${targetLanguage.label}`}
      className="fixed inset-0 z-[200000] flex flex-col items-center justify-center bg-[#061820]/85 backdrop-blur-lg select-none transition-opacity duration-300 animate-in fade-in"
    >
      {/* Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-96 h-96 rounded-full bg-[radial-gradient(circle,_rgba(193,123,88,0.25)_0%,_transparent_70%)] blur-2xl animate-pulse"
      />

      <div className="relative flex flex-col items-center text-center px-6 py-8 rounded-3xl bg-[#0E333C]/90 border border-[#C17B58]/40 shadow-[0_20px_60px_rgba(0,0,0,0.8)] max-w-sm w-[90%]">
        {/* Pulsing Brand Logo in Circle */}
        <div
          className="relative w-16 h-16 rounded-full border-2 border-[#C17B58] overflow-hidden shadow-[0_0_25px_rgba(193,123,88,0.4)] flex items-center justify-center mb-5"
          style={{ backgroundColor: "#2d0710" }}
        >
          <Image
            src="/images/brand/atlanta-logo.jpg"
            alt="ATLANTA Crest"
            fill
            className="object-cover"
            style={{ objectPosition: "52% 48%" }}
            sizes="64px"
            priority
          />
        </div>

        {/* Company Title */}
        <span className="font-display text-sm tracking-widest uppercase text-[#C17B58] font-semibold mb-1">
          ATLANTA
        </span>

        {/* Transitioning Notice with Native Script */}
        <h3 className="font-display text-xl sm:text-2xl text-white font-bold mb-1 tracking-wide">
          {targetLanguage.nativeName}
        </h3>
        <p className="text-xs text-slate-300 font-sans mb-5 font-light">
          Translating to {targetLanguage.label}...
        </p>

        {/* Animated Indeterminate Progress Line */}
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden relative">
          <div className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#D68C66] to-[#C17B58] w-full rounded-full animate-[pulse_1s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
