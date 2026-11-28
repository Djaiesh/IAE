"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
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

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>("en");
  const [mounted, setMounted] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [targetLang, setTargetLang] = useState<LanguageOption | null>(null);

  // Sync with Google Translate hidden widget
  const triggerGoogleTranslate = useCallback((langCode: LanguageCode) => {
    if (typeof window === "undefined") return;

    // Set google translate cookie across root domain and path
    const domain = window.location.hostname;
    const cookieValue = langCode === "en" ? "/en/en" : `/en/${langCode}`;
    
    document.cookie = `googtrans=${cookieValue}; path=/;`;
    if (domain !== "localhost") {
      document.cookie = `googtrans=${cookieValue}; domain=.${domain}; path=/;`;
    }

    // Trigger select dropdown if Google Translate DOM is ready, with retry if still loading
    const applySelect = () => {
      const select = document.querySelector(".goog-te-combo") as HTMLSelectElement | null;
      if (select) {
        select.value = langCode === "en" ? "" : langCode;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        return true;
      }
      return false;
    };

    if (!applySelect()) {
      setTimeout(applySelect, 300);
      setTimeout(applySelect, 800);
    }
  }, []);

  useEffect(() => {
    setMounted(true);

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
        } catch (e) {}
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
          // slight delay to let Google Translate script initialize if present
          setTimeout(() => triggerGoogleTranslate(saved), 600);
        }
      }
    } catch {}
  }, [triggerGoogleTranslate]);

  const setLanguage = useCallback((lang: LanguageCode) => {
    if (lang === language) return;

    const target = SUPPORTED_LANGUAGES.find((l) => l.code === lang) || SUPPORTED_LANGUAGES[0];
    setIsTranslating(true);
    setTargetLang(target);

    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}

    triggerGoogleTranslate(lang);

    if (lang === "en") {
      document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=.${window.location.hostname}; path=/;`;
    }

    // In-place transition: hold smooth loader briefly so translations apply without jumping or reloading
    setTimeout(() => {
      setIsTranslating(false);
      setTargetLang(null);
    }, 600);
  }, [language, triggerGoogleTranslate]);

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
