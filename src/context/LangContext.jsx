import { createContext, useContext, useEffect, useState, useCallback } from "react";

const LangContext = createContext(null);
const LS_KEY = "monfared_os_lang_v3";

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === "undefined") return "fa";
    const saved = localStorage.getItem(LS_KEY);
    if (saved === "fa" || saved === "en") return saved;
    return "fa";
  });

  useEffect(() => {
    const html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "fa" ? "rtl" : "ltr";
    document.title = lang === "fa"
      ? "مهدیار منفرد — توسعه‌دهنده متن‌باز | MONFARED"
      : "Mahdyar Monfared — Open-Source Developer";
    localStorage.setItem(LS_KEY, lang);
  }, [lang]);

  const setLang = useCallback((nextLang) => {
    if (nextLang === "fa" || nextLang === "en") setLangState(nextLang);
  }, []);

  const toggle = useCallback(() => {
    setLangState((prev) => (prev === "fa" ? "en" : "fa"));
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang, toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) {
    throw new Error("useLang must be used within a LangProvider");
  }
  return ctx;
}
