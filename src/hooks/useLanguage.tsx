"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { usePathname } from "next/navigation";
import { LanguageCode, SUPPORTED_LANGUAGES, TRANSLATIONS, LanguageOption } from "@/lib/i18n";
import { LanguageTransitionLoader } from "@/components/ui/LanguageTransitionLoader";

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: string, fallback?: string) => string;
  currentLanguageOption: LanguageOption;
  languages: LanguageOption[];
  isTranslating: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = "atlanta_preferred_lang";
const SCROLL_RESTORE_KEY = "atlanta_lang_scroll_y";

function clearGoogTransCookies() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const host = window.location.hostname;
  const expiry = "expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  document.cookie = `googtrans=; ${expiry}`;
  document.cookie = `googtrans=/en/en; ${expiry}`;
  if (host && host !== "localhost") {
    document.cookie = `googtrans=; ${expiry} domain=${host};`;
    document.cookie = `googtrans=; ${expiry} domain=.${host};`;
  }
}

function clickGoogleRestoreButton(): boolean {
  if (typeof document === "undefined") return false;
  let clicked = false;
  const iframes = document.querySelectorAll<HTMLIFrameElement>(
    "iframe.goog-te-banner-frame, iframe.VIpgJd-ZVi9od-ORHb-OEVmcd, iframe[id^=':']"
  );
  iframes.forEach((frame) => {
    try {
      const doc = frame.contentDocument || frame.contentWindow?.document;
      if (!doc) return;
      const restoreEl = doc.querySelector<HTMLElement>(
        '[id$=".restore"], a[id*="restore"], button[id*="restore"]'
      );
      if (restoreEl) {
        restoreEl.click();
        clicked = true;
      }
    } catch {
      // Ignore cross-origin iframes if any
    }
  });
  return clicked;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [language, setLanguageState] = useState<LanguageCode>("en");
  const [mounted, setMounted] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [targetLang, setTargetLang] = useState<LanguageOption | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearPendingTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const scheduleTimer = useCallback((fn: () => void, ms: number) => {
    const id = setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  // Sync with Google Translate hidden widget for any language <-> any language (including back to English)
  const triggerGoogleTranslate = useCallback((langCode: LanguageCode) => {
    if (typeof window === "undefined") return;

    const domain = window.location.hostname;

    if (langCode === "en") {
      // 1. Trigger Google's built-in "Show original" restore action inside its banner frame
      clickGoogleRestoreButton();

      // 2. Also update .goog-te-combo if "en" option exists (or reset to index 0)
      const select = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (select) {
        const hasEnOption = Array.from(select.options).some((opt) => opt.value === "en");
        if (hasEnOption) {
          select.value = "en";
          select.dispatchEvent(new Event("change", { bubbles: true }));
        } else {
          select.selectedIndex = 0;
          select.dispatchEvent(new Event("change", { bubbles: true }));
        }
      }

      // 3. Clear cookies & reset html lang/classes
      clearGoogTransCookies();
      document.documentElement.lang = "en";
      return;
    }

    const cookieValue = `/en/${langCode}`;
    document.cookie = `googtrans=${cookieValue}; path=/;`;
    if (domain && domain !== "localhost") {
      document.cookie = `googtrans=${cookieValue}; domain=.${domain}; path=/;`;
    }

    const applySelect = () => {
      const select = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (select) {
        if (select.value !== langCode) {
          select.value = langCode;
        }
        select.dispatchEvent(new Event("change", { bubbles: true }));
        return true;
      }
      return false;
    };

    if (!applySelect()) {
      scheduleTimer(applySelect, 300);
      scheduleTimer(applySelect, 800);
    } else {
      // Second gentle sync in case switching between two non-English languages needs a confirm tick
      scheduleTimer(applySelect, 250);
    }
  }, [scheduleTimer]);

  useEffect(() => {
    setMounted(true);

    // Restore scroll position seamlessly if a fallback reload occurred when resetting back to English
    try {
      const savedScroll = sessionStorage.getItem(SCROLL_RESTORE_KEY);
      if (savedScroll !== null) {
        sessionStorage.removeItem(SCROLL_RESTORE_KEY);
        const y = parseInt(savedScroll, 10);
        if (!Number.isNaN(y) && y > 0) {
          requestAnimationFrame(() => window.scrollTo(0, y));
        }
      }
    } catch {}

    // Initialize Google Translate only on client after React has hydrated
    if (typeof window !== "undefined") {
      (window as any).googleTranslateElementInit = () => {
        try {
          if ((window as any).google && (window as any).google.translate) {
            new (window as any).google.translate.TranslateElement(
              {
                pageLanguage: "en",
                includedLanguages: "en,ta,te,hi,kn",
                autoDisplay: false,
              },
              "google_translate_element"
            );
          }
        } catch {}
      };

      const existingScript = document.getElementById("google-translate-script");
      if (!existingScript) {
        const script = document.createElement("script");
        script.id = "google-translate-script";
        script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
        script.async = true;
        document.body.appendChild(script);
      }
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY) as LanguageCode | null;
      if (saved && SUPPORTED_LANGUAGES.some((l) => l.code === saved)) {
        setLanguageState(saved);
        if (saved !== "en") {
          scheduleTimer(() => triggerGoogleTranslate(saved), 600);
        } else {
          clearGoogTransCookies();
        }
      }
    } catch {}

    return () => {
      clearPendingTimers();
    };
  }, [triggerGoogleTranslate, scheduleTimer, clearPendingTimers]);

  // Re-apply translation on Next.js soft route navigation when a non-English language is active
  useEffect(() => {
    if (!mounted || language === "en") return;
    const t1 = setTimeout(() => triggerGoogleTranslate(language), 150);
    const t2 = setTimeout(() => triggerGoogleTranslate(language), 550);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [pathname, language, mounted, triggerGoogleTranslate]);

  const setLanguage = useCallback(
    (lang: LanguageCode) => {
      if (lang === language) return;

      clearPendingTimers();

      const target = SUPPORTED_LANGUAGES.find((l) => l.code === lang) || SUPPORTED_LANGUAGES[0];
      setIsTranslating(true);
      setTargetLang(target);

      setLanguageState(lang);
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {}

      triggerGoogleTranslate(lang);

      if (lang === "en") {
        // Retry restore at 250ms, then check at 700ms if Google Translate DOM still remained translated
        scheduleTimer(() => triggerGoogleTranslate("en"), 250);
        scheduleTimer(() => {
          const stillTranslated =
            document.documentElement.classList.contains("translated-ltr") ||
            document.documentElement.classList.contains("translated-rtl") ||
            document.querySelectorAll("font").length > 0;

          if (stillTranslated) {
            // Preserve exact scroll position and cleanly reset Google Translate's mutated DOM back to English
            clearGoogTransCookies();
            try {
              sessionStorage.setItem(SCROLL_RESTORE_KEY, String(window.scrollY));
              sessionStorage.setItem("atlanta_skip_intro_once", "1");
            } catch {}
            window.location.reload();
            return;
          }

          setIsTranslating(false);
          setTargetLang(null);
        }, 700);
        return;
      }

      // In-place transition for target language
      scheduleTimer(() => {
        setIsTranslating(false);
        setTargetLang(null);
      }, 650);
    },
    [language, triggerGoogleTranslate, clearPendingTimers, scheduleTimer]
  );

  const t = useCallback(
    (key: string, fallback?: string): string => {
      const activeDict = TRANSLATIONS[language];
      if (activeDict && activeDict[key]) {
        return activeDict[key];
      }
      const defaultDict = TRANSLATIONS.en;
      if (defaultDict && defaultDict[key]) {
        return defaultDict[key];
      }
      return fallback || key;
    },
    [language]
  );

  const currentLanguageOption =
    SUPPORTED_LANGUAGES.find((l) => l.code === language) || SUPPORTED_LANGUAGES[0];

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        currentLanguageOption,
        languages: SUPPORTED_LANGUAGES,
        isTranslating,
      }}
    >
      {/* Hidden Google Translate Hook Container - mounted only after client hydration */}
      {mounted && <div id="google_translate_element" style={{ display: "none" }} suppressHydrationWarning />}

      {/* In-Place Luxury Language Transition Loader (Never reloads page, keeps exact scroll position) */}
      <LanguageTransitionLoader isVisible={isTranslating} targetLanguage={targetLang} />

      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    // Graceful fallback if used outside provider during SSR/render
    return {
      language: "en" as LanguageCode,
      setLanguage: () => {},
      t: (key: string, fallback?: string) => TRANSLATIONS.en[key] || fallback || key,
      currentLanguageOption: SUPPORTED_LANGUAGES[0],
      languages: SUPPORTED_LANGUAGES,
      isTranslating: false,
    };
  }
  return context;
}
