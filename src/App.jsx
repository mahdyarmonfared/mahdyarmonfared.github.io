import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LangProvider, useLang } from "./context/LangContext.jsx";
import {
  ABOUT_COPY,
  BRAND,
  HOME_COPY,
  NAV_ITEMS,
  REPOS,
  REPO_CATEGORIES,
  SOCIALS,
  t
} from "./content.js";
import { GraffitiBg } from "./components/GraffitiBg.jsx";
import { DimensionLoader } from "./components/DimensionLoader.jsx";
import { FX_DEFS, GlitchOverlay } from "./components/GlitchOverlay.jsx";
import { GlitchTitle } from "./components/GlitchTitle.jsx";
import { BrandLogo } from "./components/BrandLogo.jsx";
import { SpiderScrollTracker } from "./components/SpiderScrollTracker.jsx";
import { RepoCard } from "./components/RepoCard.jsx";
import { RepoModal } from "./components/RepoModal.jsx";
import { LogTerminalDrawer } from "./components/LogTerminalDrawer.jsx";
import {
  IconArrowUp,
  IconClose,
  IconCopy,
  IconExternal,
  IconGithub,
  IconLogs,
  IconMenu,
  IconScan,
  IconSoundOff,
  IconSoundOn
} from "./components/Icons.jsx";
import { sfx } from "./audio/sfx.js";

function WebsiteShell() {
  const { lang, toggle } = useLang();

  const [booting, setBooting] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [muted, setMuted] = useState(() => sfx.isMuted());
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return (
      localStorage.getItem("sv_reduced") === "true" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  });

  const [logsOpen, setLogsOpen] = useState(false);
  const [logs, setLogs] = useState(() => [
    {
      text: lang === "fa" ? "پورتفولیوی متن‌باز آماده است." : "Open-Source website initialized.",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    }
  ]);

  const [selectedRepo, setSelectedRepo] = useState(null);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [scanning, setScanning] = useState(false);
  const [revealedCount, setRevealedCount] = useState(99);

  const [fxState, setFxState] = useState({ name: "", word: "" });
  const fxTimerRef = useRef(null);
  const scanTimersRef = useRef([]);

  const handleFinishBoot = useCallback(() => setBooting(false), []);

  useEffect(() => {
    localStorage.setItem("sv_reduced", String(reducedMotion));
  }, [reducedMotion]);

  useEffect(() => {
    return () => {
      clearTimeout(fxTimerRef.current);
      scanTimersRef.current.forEach(clearTimeout);
      sfx.dispose();
    };
  }, []);

  // Active nav highlight via IntersectionObserver as visitor scrolls
  useEffect(() => {
    const ids = NAV_ITEMS.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const addLog = useCallback((text) => {
    const time = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    setLogs((prev) => [{ text, time }, ...prev].slice(0, 30));
  }, []);

  const fireFx = useCallback(
    (name, customWord = "") => {
      const def = FX_DEFS[name];
      if (!def) return;
      clearTimeout(fxTimerRef.current);
      setFxState({ name, word: customWord });
      sfx.playFx(name);
      fxTimerRef.current = setTimeout(() => {
        setFxState({ name: "", word: "" });
      }, reducedMotion ? 850 : def.ms);
    },
    [reducedMotion]
  );

  // Keyboard shortcut: ~ or Ctrl+L to toggle Logs/CLI drawer
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
        e.preventDefault();
        setLogsOpen((v) => {
          sfx.playFx("drawer");
          return !v;
        });
      } else if (!typing && (e.key === "`" || e.key === "~")) {
        e.preventDefault();
        setLogsOpen((v) => {
          sfx.playFx("drawer");
          return !v;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const scrollToSection = useCallback((id) => {
    setMobileMenuOpen(false);
    fireFx("nav");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
      addLog(`Scroll -> #${id}`);
    }
  }, [addLog, fireFx]);

  const handleToggleMute = () => {
    const nextMuted = !muted;
    sfx.setMuted(nextMuted);
    setMuted(nextMuted);
    if (!nextMuted) sfx.click();
    addLog(nextMuted ? "Audio muted" : "Audio active");
  };

  const handleCopyText = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      fireFx("copy");
      addLog(lang === "fa" ? `کپی شد: ${label}` : `Copied: ${label}`);
    } catch {
      fireFx("err");
    }
  };

  const runRepoScan = () => {
    if (scanning) return;
    scanTimersRef.current.forEach(clearTimeout);
    scanTimersRef.current = [];

    fireFx("scan");
    setScanning(true);
    setRevealedCount(0);
    addLog(lang === "fa" ? "اسکن مخازن متن‌باز آغاز شد." : "Open-source repo scan started.");

    REPOS.forEach((_, i) => {
      const id = setTimeout(() => {
        setRevealedCount(i + 1);
      }, 220 * (i + 1));
      scanTimersRef.current.push(id);
    });

    const endId = setTimeout(() => {
      setScanning(false);
      setRevealedCount(99);
      fireFx("open", lang === "fa" ? "آماده!" : "READY!");
      addLog(
        lang === "fa"
          ? `اسکن ${REPOS.length} مخزن کامل شد.`
          : `Scan completed across ${REPOS.length} repos.`
      );
    }, 220 * (REPOS.length + 1));
    scanTimersRef.current.push(endId);
  };

  const filteredRepos = useMemo(() => {
    return REPOS.filter((r) => {
      const catMatch = activeCategory === "all" || r.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      if (!q) return catMatch;
      const hay = `${r.name} ${r.summary.en} ${r.summary.fa} ${r.stack.join(" ")}`.toLowerCase();
      return catMatch && hay.includes(q);
    });
  }, [activeCategory, searchQuery]);

  const fxClass = !reducedMotion && fxState.name ? FX_DEFS[fxState.name]?.cls || "" : "";

  return (
    <div
      className={`relative min-h-screen w-full bg-[#0A0A0D] text-[#F2EDE0] flex flex-col ${
        reducedMotion ? "reduced-motion" : ""
      }`}
    >
      {/* Pre-baked static night-alley graffiti wall */}
      <GraffitiBg />

      {/* Startup Dimension Jump Loading Overlay */}
      {booting && <DimensionLoader lang={lang} onFinish={handleFinishBoot} />}

      {/* Website Wrapper */}
      <div className={`relative z-10 flex flex-col min-h-screen w-full ${fxClass}`}>
        {/* Sticky Website Navbar */}
        <header className="sticky top-0 z-30 w-full bg-[#050507]/95 backdrop-blur-sm border-b-2 border-[#FF2E93]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[60px] flex items-center justify-between gap-3">
            {/* Full Brand Lockup */}
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("hero");
              }}
              dir={lang === "fa" ? "rtl" : "ltr"}
              className="flex items-center gap-2.5 min-w-0 shrink-0"
            >
              <BrandLogo className="size-8 sm:size-9" />
              <span
                className="truncate"
                style={{
                  fontFamily: lang === "fa" ? "var(--font-display-fa)" : "var(--font-glitch)",
                  fontSize: lang === "fa" ? "clamp(20px, 3vw, 26px)" : "clamp(16px, 2.5vw, 22px)",
                  lineHeight: 1.05,
                  color: "#F2EDE0",
                  textShadow: "2px 0 #FF2E93, -2px 0 #00E5FF"
                }}
              >
                {t(lang, BRAND.full)}
              </span>
              <span className="hidden md:inline-block px-2 py-0.5 text-[10px] font-mono font-bold bg-[#FFE600] text-[#0A0A0D] skew-x-[-8deg]">
                OSS
              </span>
            </a>

            {/* Desktop Horizontal Website Nav Links */}
            <nav
              aria-label={lang === "fa" ? "منوی اصلی سایت" : "Primary navigation"}
              className="hidden md:flex items-center gap-1.5"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`sv-navlink ${activeSection === item.id ? "is-active" : ""}`}
                >
                  {t(lang, item.label)}
                </a>
              ))}
            </nav>

            {/* Right Website Utility Bar */}
            <div dir="ltr" className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  toggle();
                }}
                aria-label={lang === "fa" ? "Switch to English" : "تغییر به فارسی"}
                title={lang === "fa" ? "English" : "فارسی"}
                className="h-9 px-2.5 border-2 border-[#2A2A35] bg-[#0A0A0D] font-mono text-xs font-bold text-[#F2EDE0] hover:border-[#00E5FF] hover:text-[#00E5FF]"
              >
                {lang === "fa" ? "EN" : "FA"}
              </button>

              <button
                type="button"
                onClick={handleToggleMute}
                aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
                title={muted ? "Sound: OFF" : "Sound: ON"}
                className={`size-9 flex items-center justify-center border-2 bg-[#0A0A0D] ${
                  muted
                    ? "border-[#FF2E93] text-[#FF2E93]"
                    : "border-[#2A2A35] text-[#F2EDE0] hover:border-[#FFE600] hover:text-[#FFE600]"
                }`}
              >
                {muted ? <IconSoundOff className="size-4" /> : <IconSoundOn className="size-4" />}
              </button>

              <button
                type="button"
                onClick={() => {
                  setLogsOpen((v) => {
                    sfx.playFx("drawer");
                    return !v;
                  });
                }}
                aria-label={lang === "fa" ? "ترمینال CLI و لاگ" : "Toggle CLI Drawer"}
                title="CLI / Logs (~)"
                className={`size-9 flex items-center justify-center border-2 ${
                  logsOpen
                    ? "border-[#00E5FF] bg-[#00E5FF] text-[#0A0A0D]"
                    : "border-[#2A2A35] bg-[#0A0A0D] text-[#F2EDE0] hover:border-[#00E5FF] hover:text-[#00E5FF]"
                }`}
              >
                <IconLogs className="size-4" />
              </button>

              <a
                href={SOCIALS[0].href}
                target="_blank"
                rel="noreferrer"
                onClick={() => fireFx("jump", lang === "fa" ? "گیت‌هاب!" : "GITHUB!")}
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 border-2 border-[#0A0A0D] bg-[#FF2E93] text-[#0A0A0D] hover:text-[#0A0A0D] font-mono text-xs font-extrabold shadow-[-3px_3px_0_#FFE600] hover:bg-[#FFE600]"
              >
                <IconGithub className="size-4" />
                <span>GitHub</span>
              </a>

              {/* Mobile Hamburger Menu Toggle */}
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  setMobileMenuOpen((v) => !v);
                }}
                aria-expanded={mobileMenuOpen ? "true" : "false"}
                aria-label={lang === "fa" ? "منوی موبایل" : "Toggle mobile menu"}
                className="md:hidden size-9 flex items-center justify-center border-2 border-[#FFE600] bg-[#FFE600] text-[#0A0A0D]"
              >
                {mobileMenuOpen ? <IconClose className="size-4" /> : <IconMenu className="size-4" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Navigation Drawer */}
          {mobileMenuOpen && (
            <nav
              aria-label={lang === "fa" ? "منوی موبایل" : "Mobile navigation"}
              className="md:hidden border-t-2 border-[#2A2A35] bg-[#050507] px-4 py-3 flex flex-col gap-2"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`sv-navlink justify-between py-2.5 ${
                    activeSection === item.id ? "is-active" : "border-[#1C1C24] bg-[#0A0A0D]"
                  }`}
                >
                  <span>{t(lang, item.label)}</span>
                  <span className="font-mono text-xs opacity-70">#</span>
                </a>
              ))}
              <div className="flex gap-2 pt-1">
                <a
                  href={SOCIALS[0].href}
                  target="_blank"
                  rel="noreferrer"
                  className="sv-btn flex-1 text-xs"
                  style={{ background: "#FF2E93", boxShadow: "-3px 3px 0 #FFE600" }}
                >
                  <IconGithub className="size-4" />
                  <span>GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setReducedMotion((v) => !v);
                  }}
                  className="sv-btn flex-1 text-xs"
                  style={{ background: "#1A1A22", color: "#F2EDE0", borderColor: "#F2EDE0" }}
                >
                  {reducedMotion
                    ? lang === "fa"
                      ? "گلیچ: خاموش"
                      : "FX: Reduced"
                    : lang === "fa"
                    ? "گلیچ: روشن"
                    : "FX: Full"}
                </button>
              </div>
            </nav>
          )}
        </header>

        {/* Scrollable Website Content */}
        <main className="flex-1 w-full">
          {/* SECTION 1: HERO (Miles Morales Stacked Identity Lockup) */}
          <section
            id="hero"
            className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-16 sm:pb-20"
          >
            <div className="flex flex-col gap-6 sm:gap-8">
              {/* Role Kicker Pill */}
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`inline-block px-3 py-1 bg-[#FFE600] text-[#0A0A0D] text-xs sm:text-sm font-black skew-x-[-8deg] shadow-[-4px_4px_0_#FF2E93] ${
                    lang === "fa" ? "" : "font-mono"
                  }`}
                >
                  {t(lang, HOME_COPY.kicker)}
                </span>
                <span className="font-mono text-xs text-[#00E5FF] font-bold">
                  <bdi dir="ltr">7 REPOS · MIT / APACHE-2.0</bdi>
                </span>
              </div>

              {/* Stacked Animated Miles Morales-Weight Full Name Lockup (EN & FA) */}
              <h1 className="m-0 py-1 overflow-visible">
                <GlitchTitle isFa={lang === "fa"} size="hero" />
              </h1>

              {/* Concise Open-Source Mission Statement Box */}
              <div className="sv-box max-w-3xl flex flex-col gap-4">
                <p className="text-sm sm:text-lg leading-relaxed text-[#F2EDE0]">
                  {t(lang, HOME_COPY.bannerSub)}
                </p>

                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => scrollToSection("repos")}
                    className="sv-btn"
                    style={{ background: "#FFE600", boxShadow: "-4px 4px 0 #FF2E93" }}
                  >
                    {t(lang, HOME_COPY.ctaRepos)}
                  </button>

                  <a
                    href={SOCIALS[0].href}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => fireFx("jump")}
                    className="sv-btn"
                    style={{ background: "#00E5FF", boxShadow: "-4px 4px 0 #FF2E93" }}
                  >
                    <IconGithub className="size-4" />
                    <span>{t(lang, HOME_COPY.ctaGithub)}</span>
                    <IconExternal className="size-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      sfx.playFx("drawer");
                      setLogsOpen(true);
                    }}
                    className="sv-btn sv-btn-dark"
                  >
                    <IconLogs className="size-4 text-[#00E5FF]" />
                    <span>{t(lang, HOME_COPY.quickLogs)}</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2: OPEN-SOURCE REPOSITORIES */}
          <section
            id="repos"
            className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16"
          >
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="sv-h">
                  {lang === "fa" ? "پروژه‌ها و ابزارهای متن‌باز" : "OPEN-SOURCE PROJECTS"}
                </h2>

                <button
                  type="button"
                  onClick={runRepoScan}
                  className="sv-btn"
                  style={{ background: "#FF2E93", boxShadow: "-4px 4px 0 #FFE600" }}
                >
                  <IconScan className="size-4" />
                  <span>{t(lang, HOME_COPY.ctaScan)}</span>
                </button>
              </div>

              {/* Filter & Search Bar */}
              <div className="sv-box flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {REPO_CATEGORIES.map((cat) => {
                    const active = activeCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          fireFx("filter");
                          setActiveCategory(cat.id);
                        }}
                        className="sv-btn text-xs sm:text-sm"
                        style={{
                          minHeight: "40px",
                          background: active ? "#FFE600" : "#1A1A22",
                          color: active ? "#0A0A0D" : "#F2EDE0",
                          borderColor: active ? "#0A0A0D" : "#F2EDE0",
                          boxShadow: active ? "-4px 4px 0 #FF2E93" : "-3px 3px 0 #00E5FF"
                        }}
                      >
                        {t(lang, cat.label)}
                      </button>
                    );
                  })}
                </div>

                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={lang === "fa" ? "جستجو در نام یا ابزار…" : "Search repo or stack…"}
                  aria-label={lang === "fa" ? "جستجوی مخازن" : "Search repositories"}
                  className="sv-field w-full sm:w-64 text-sm"
                />
              </div>

              {/* Scan Progress Strip */}
              {scanning && (
                <div
                  role="status"
                  className="flex items-center gap-3.5 bg-[#050507] border-2 border-[#F2EDE0] shadow-[-5px_5px_0_#00E5FF] px-4 py-2.5"
                >
                  <span className="font-bold text-xs sm:text-sm whitespace-nowrap">
                    {lang === "fa"
                      ? `در حال اسکن مخازن… ${Math.min(revealedCount, REPOS.length)} / ${REPOS.length}`
                      : `Scanning repos… ${Math.min(revealedCount, REPOS.length)} / ${REPOS.length}`}
                  </span>
                  <div className="flex-1 h-3.5 bg-[#15151B]">
                    <div
                      className="h-full transition-all duration-150"
                      style={{
                        width: `${Math.round((Math.min(revealedCount, REPOS.length) / REPOS.length) * 100)}%`,
                        background:
                          "repeating-linear-gradient(90deg, #FFE600 0 12px, transparent 12px 16px)"
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Colored Spider-Verse Repo Cards Grid */}
              {filteredRepos.length === 0 ? (
                <div className="sv-box text-center py-10">
                  <p className="text-lg font-bold text-[#FF2E93]">
                    {lang === "fa" ? "مخزنی با این فیلتر پیدا نشد." : "No matching repositories found."}
                  </p>
                  <button
                    type="button"
                    className="sv-btn mt-4"
                    onClick={() => {
                      fireFx("reset");
                      setActiveCategory("all");
                      setSearchQuery("");
                    }}
                    style={{ background: "#FFE600" }}
                  >
                    {lang === "fa" ? "بازنشانی فیلترها" : "RESET FILTERS"}
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredRepos.map((repo, idx) => (
                    <RepoCard
                      key={repo.id}
                      repo={repo}
                      lang={lang}
                      scanning={scanning}
                      revealed={idx < revealedCount}
                      selected={selectedRepo?.id === repo.id}
                      onClick={(r) => {
                        fireFx("open", r.name.toUpperCase());
                        setSelectedRepo(r);
                        addLog(`${lang === "fa" ? "مشاهده" : "Opened"}: ${r.name}`);
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* SECTION 3: ABOUT (Minimal Essential Open-Source Profile) */}
          <section
            id="about"
            className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16"
          >
            <div className="flex flex-col gap-6">
              <h2 className="sv-h">{t(lang, ABOUT_COPY.title)}</h2>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="sv-box lg:col-span-7 flex flex-col gap-3">
                  <p className="text-lg sm:text-xl font-black text-[#FFE600]">
                    {t(lang, ABOUT_COPY.lead)}
                  </p>
                  <p className="selectable text-sm sm:text-base leading-relaxed text-[#CFC9E0]">
                    {t(lang, ABOUT_COPY.bio)}
                  </p>
                </div>

                <div
                  className="sv-box lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3"
                  style={{ boxShadow: "-6px 6px 0 #00E5FF" }}
                >
                  {ABOUT_COPY.facts.map((f, i) => (
                    <div
                      key={i}
                      className="flex flex-col gap-0.5 bg-[#050507] border-2 border-[#2A2A35] px-3 py-2.5"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#00E5FF]">
                        {t(lang, f.k)}
                      </span>
                      <span className="text-sm font-bold text-[#F2EDE0]">
                        {t(lang, f.v).startsWith("@") ? (
                          <bdi dir="ltr">{t(lang, f.v)}</bdi>
                        ) : (
                          t(lang, f.v)
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 4: DIRECT CONTACT */}
          <section
            id="contact"
            className="scroll-mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 sm:pb-24"
          >
            <div className="flex flex-col gap-6">
              <h2 className="sv-h">{t(lang, ABOUT_COPY.contactTitle)}</h2>

              <div
                className="sv-box flex flex-col md:flex-row md:items-center justify-between gap-4"
                style={{ boxShadow: "-6px 6px 0 #FFE600" }}
              >
                <div className="flex flex-wrap items-center gap-3 bg-[#050507] border-2 border-[#F2EDE0] px-3.5 py-2.5">
                  <bdi
                    dir="ltr"
                    className="selectable font-mono text-xs sm:text-sm font-bold text-[#F2EDE0] break-all"
                  >
                    {BRAND.email}
                  </bdi>
                  <button
                    type="button"
                    onClick={() => handleCopyText(BRAND.email, "Email")}
                    className="sv-btn text-xs"
                    style={{ background: "#B6FF3B", minHeight: "36px" }}
                  >
                    <IconCopy className="size-3.5" />
                    <span>{lang === "fa" ? "کپی ایمیل" : "COPY"}</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-3">
                  {SOCIALS.map((s, idx) => (
                    <a
                      key={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      className="sv-btn text-xs sm:text-sm"
                      style={{
                        background: idx === 0 ? "#FFE600" : idx === 1 ? "#00E5FF" : "#F2EDE0",
                        boxShadow: "-4px 4px 0 #FF2E93"
                      }}
                    >
                      <span>{s.label}</span>
                      <IconExternal className="size-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Website Footer */}
        <footer className="bg-[#050507] border-t-2 border-[#FF2E93] py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <BrandLogo className="size-7" />
              <span
                dir={lang === "fa" ? "rtl" : "ltr"}
                className="text-lg sm:text-xl text-[#F2EDE0]"
                style={{
                  fontFamily: lang === "fa" ? "var(--font-display-fa)" : "var(--font-glitch)",
                  textShadow: "1.5px 0 #FF2E93, -1.5px 0 #00E5FF"
                }}
              >
                {t(lang, BRAND.full)}
              </span>
              <span className="font-mono text-xs text-[#B8B2D0]">
                {lang === "fa"
                  ? "توسعه‌دهنده متن‌باز، وب و پروداکت · MIT / Apache-2.0"
                  : "OPEN-SOURCE & PRODUCT BUILDER · MIT / APACHE-2.0"}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setReducedMotion((v) => !v)}
                className="font-mono text-xs text-[#CFC9E0] hover:text-[#FFE600] underline"
              >
                {reducedMotion
                  ? lang === "fa"
                    ? "فعال‌سازی گلیچ‌ها"
                    : "Enable Glitch FX"
                  : lang === "fa"
                  ? "کاهش حرکت"
                  : "Reduce Motion"}
              </button>

              <button
                type="button"
                onClick={() => scrollToSection("hero")}
                className="sv-btn text-xs"
                style={{
                  minHeight: "38px",
                  background: "#FFE600",
                  boxShadow: "-3px 3px 0 #FF2E93"
                }}
              >
                <IconArrowUp className="size-3.5" />
                <span>{lang === "fa" ? "بازگشت به بالا" : "TOP"}</span>
              </button>
            </div>
          </div>
        </footer>
      </div>

      {/* Repo Dossier Modal */}
      <RepoModal
        repo={selectedRepo}
        lang={lang}
        onClose={() => {
          sfx.playFx("close");
          setSelectedRepo(null);
        }}
        onCopyClone={(r) => handleCopyText(r.clone, `${r.name} clone`)}
      />

      {/* Slide-out CLI & Logs Drawer */}
      <LogTerminalDrawer
        open={logsOpen}
        onClose={() => {
          sfx.playFx("close");
          setLogsOpen(false);
        }}
        logs={logs}
        onClearLogs={() =>
          setLogs([
            {
              text: lang === "fa" ? "لاگ‌ها پاک شدند." : "Logs cleared.",
              time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
            }
          ])
        }
        railPos="left"
        lang={lang}
        onNavigate={(id) => scrollToSection(id)}
        onOpenRepo={(r) => {
          setLogsOpen(false);
          setSelectedRepo(r);
          fireFx("open", r.name.toUpperCase());
        }}
        onToggleLang={toggle}
        onTriggerFx={fireFx}
        onLog={addLog}
      />

      {/* GSAP ScrollTrigger Walking & Web-Shooting Cyber Spider */}
      <SpiderScrollTracker
        lang={lang}
        reducedMotion={reducedMotion}
        onWebShoot={() => fireFx("jump", lang === "fa" ? "تار!" : "WEB ZIP!")}
      />

      {/* Per-Action Full-Window Glitch Overlay */}
      <GlitchOverlay
        activeFx={fxState.name}
        customWord={fxState.word}
        scanLine={scanning}
        lang={lang}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}

export default function App() {
  return (
    <LangProvider>
      <WebsiteShell />
    </LangProvider>
  );
}
