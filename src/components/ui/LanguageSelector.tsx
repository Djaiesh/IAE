"use client";

import React, { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";
import { LanguageCode } from "@/lib/i18n";
import { cn } from "@/lib/utils";

interface LanguageSelectorProps {
  className?: string;
  variant?: "navbar" | "mobile" | "footer";
}

export function LanguageSelector({
  className = "",
  variant = "navbar",
}: LanguageSelectorProps) {
  const { language, setLanguage, languages, currentLanguageOption } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelect = (code: LanguageCode) => {
    setLanguage(code);
    setIsOpen(false);
  };

  if (variant === "mobile") {
    return (
      <div ref={containerRef} translate="no" className={cn("notranslate relative w-full py-2", className)}>
        <span className="text-[10px] font-sans uppercase font-bold tracking-widest text-[#C17B58] block mb-2 px-1">
          Language / மொழி / భాష / भाषा
        </span>

        {/* Mobile Dropdown Trigger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-haspopup="true"
          aria-expanded={isOpen}
          aria-label="Select Language"
          className={cn(
            "w-full flex items-center justify-between px-4 py-3 rounded-2xl border text-sm font-sans transition-all cursor-pointer select-none",
            isOpen
              ? "border-[#C17B58] bg-[#C17B58]/15 text-white shadow-[0_0_20px_rgba(193,123,88,0.2)]"
              : "border-[#B8D0CE]/25 bg-white/5 hover:bg-white/10 hover:border-[#C17B58]/50 text-white"
          )}
        >
          <span className="flex items-center gap-2.5">
            <Globe className="w-4 h-4 text-[#C17B58] shrink-0" />
            <span className="font-semibold text-white">
              {currentLanguageOption.nativeName}
            </span>
            <span className="text-xs text-slate-400">
              ({currentLanguageOption.label})
            </span>
          </span>
          <ChevronDown
            className={cn(
              "w-4 h-4 text-slate-300 transition-transform duration-200 shrink-0",
              isOpen && "rotate-180 text-[#C17B58]"
            )}
          />
        </button>

        {/* Mobile Dropdown Options List */}
        {isOpen && (
          <div
            role="menu"
            aria-orientation="vertical"
            className="mt-2 w-full rounded-2xl bg-[#061820]/95 backdrop-blur-2xl border border-[#B8D0CE]/25 shadow-[0_15px_40px_rgba(3,12,16,0.85)] py-1.5 px-1.5 space-y-1 z-50"
          >
            {languages.map((lang) => {
              const isSelected = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="menuitem"
                  onClick={() => handleSelect(lang.code)}
                  className={cn(
                    "w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-sans transition-all cursor-pointer text-left",
                    isSelected
                      ? "bg-[#C17B58]/20 text-white font-bold border border-[#C17B58]/50"
                      : "text-slate-300 hover:text-white hover:bg-white/10"
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-white text-xs font-medium">
                      {lang.nativeName}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      · {lang.label}
                    </span>
                  </div>
                  {isSelected && <Check className="w-3.5 h-3.5 text-[#C17B58] shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div ref={containerRef} translate="no" className={cn("notranslate relative inline-block text-left", className)}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        aria-label="Change Language"
        className={cn(
          "inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border text-xs font-sans transition-all cursor-pointer shadow-sm select-none",
          isOpen
            ? "border-[#C17B58] bg-[#C17B58]/20 text-white shadow-[0_0_15px_rgba(193,123,88,0.3)]"
            : "border-[#B8D0CE]/25 bg-white/5 hover:bg-white/10 hover:border-[#C17B58]/60 text-slate-200 hover:text-white"
        )}
      >
        <Globe className="w-3.5 h-3.5 text-[#C17B58] shrink-0" />
        <span className="font-semibold tracking-wide text-[11px] sm:text-xs">
          {currentLanguageOption.shortCode}
        </span>
        <ChevronDown
          className={cn(
            "w-3 h-3 text-slate-400 transition-transform duration-200",
            isOpen && "rotate-180 text-[#C17B58]"
          )}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div
          role="menu"
          aria-orientation="vertical"
          translate="no"
          className="notranslate absolute right-0 mt-2 w-48 rounded-2xl bg-[#061820]/95 backdrop-blur-2xl border border-[#B8D0CE]/25 shadow-[0_15px_40px_rgba(3,12,16,0.8)] py-1.5 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="px-3 py-1.5 border-b border-white/10 mb-1">
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-[#C17B58] block">
              Select Language
            </span>
          </div>

          <div className="space-y-0.5 px-1">
            {languages.map((lang) => {
              const isSelected = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="menuitem"
                  onClick={() => handleSelect(lang.code)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-sans transition-all cursor-pointer text-left group",
                    isSelected
                      ? "bg-[#C17B58]/20 text-white font-bold"
                      : "text-slate-300 hover:text-white hover:bg-white/5"
                  )}
                >
                  <div className="flex flex-col">
                    <span className="text-white group-hover:text-[#C17B58] transition-colors leading-tight font-medium">
                      {lang.nativeName}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {lang.label}
                    </span>
                  </div>

                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-[#C17B58]/30 border border-[#C17B58] flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-white" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
