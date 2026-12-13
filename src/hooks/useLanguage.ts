import { useCallback, useEffect, useState } from "react";
import type { LanguageCode } from "../data/types";
import { translations } from "../data/translations";

const STORAGE_KEY = "cr-language";
const SUPPORTED: LanguageCode[] = ["en", "es"];

function detectInitialLanguage(): LanguageCode {
  if (typeof window === "undefined") return "en";

  // A ?lang= parameter wins, so each language has its own shareable URL
  // (used by hreflang, the canonical link and the sitemap).
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl && SUPPORTED.includes(fromUrl as LanguageCode)) {
    return fromUrl as LanguageCode;
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED.includes(stored as LanguageCode)) {
    return stored as LanguageCode;
  }

  const browserLangs = window.navigator.languages ?? [window.navigator.language];
  for (const browserLang of browserLangs) {
    const short = browserLang.slice(0, 2).toLowerCase();
    if (SUPPORTED.includes(short as LanguageCode)) {
      return short as LanguageCode;
    }
  }

  return "en";
}

export function useLanguage() {
  const [lang, setLangState] = useState<LanguageCode>(() => detectInitialLanguage());
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = "ltr";
    window.localStorage.setItem(STORAGE_KEY, lang);

    // Keep the address bar in step with the language without a reload:
    // English lives at the bare URL, Spanish at ?lang=es.
    const url = new URL(window.location.href);
    if (lang === "en") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    if (url.href !== window.location.href) {
      window.history.replaceState(window.history.state, "", url);
    }
  }, [lang]);

  const setLang = useCallback((next: LanguageCode) => {
    setLangState(next);
    setAnnouncement(translations[next].languageSwitcher.announce);
  }, []);

  return {
    lang,
    setLang,
    t: translations[lang],
    languageAnnouncement: announcement,
  };
}
