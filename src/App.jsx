import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LangProvider, useLang } from "./context/LangContext.jsx";
import {
  ABOUT_COPY,
  BRAND,
  HOME_COPY,
  NAV_ITEMS,
  REPOS,
  REPO_CATEGORIES,
  SETTINGS_COPY,
  SOCIALS,
  t
} from "./content.js";
import { GraffitiBg } from "./components/GraffitiBg.jsx";
import { DimensionLoader } from "./components/DimensionLoader.jsx";
import { FX_DEFS, GlitchOverlay } from "./components/GlitchOverlay.jsx";
import { RepoCard } from "./components/RepoCard.jsx";
import { RepoModal } from "./components/RepoModal.jsx";
import { LogTerminalDrawer } from "./components/LogTerminalDrawer.jsx";
import {
  IconAbout,
  IconCopy,
  IconExternal,
  IconGithub,
  IconHome,
  IconLogs,
  IconRepos,
  IconScan,
  IconSettings,
  IconSoundOff,
  IconSoundOn
} from "./components/Icons.jsx";
import { sfx } from "./audio/sfx.js";

const NAV_ICONS = {
  home: IconHome,
  repos: IconRepos,
  about: IconAbout,
  settings: IconSettings
};

function AppShell() {
  const { lang, setLang, toggle } = useLang();

  const [booting, setBooting] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const [page, setPage] = useState("home");
  const [railPos, setRailPos] = useState(() => localStorage.getItem("sv_rail_pos") || "left");
  const [showLabels, setShowLabels] = useState(() => localStorage.getItem("sv_labels") !== "false");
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
      text: lang === "fa" ? "محیط متن‌باز آماده است." : "Open-Source workspace initialized.",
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
    localStorage.setItem("sv_rail_pos", railPos);
  }, [railPos]);

  useEffect(() => {
    localStorage.setItem("sv_labels", String(showLabels));
  }, [showLabels]);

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
      sfx.glitch(name);
      fxTimerRef.current = setTimeout(() => {
        setFxState({ name: "", word: "" });
      }, reducedMotion ? 900 : def.ms);
    },
    [reducedMotion]
  );

  // Keyboard shortcuts: Ctrl+L or ~ for Logs/CLI, Ctrl+T for Scan
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      const typing = tag === "INPUT" || tag === "TEXTAREA";

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "l") {
        e.preventDefault();
        sfx.noise(420, 2200, 0.14, 0.16);
        setLogsOpen((v) => !v);
      } else if (!typing && (e.key === "`" || e.key === "~")) {
        e.preventDefault();
        sfx.noise(420, 2200, 0.14, 0.16);
        setLogsOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavigate = (nextPage) => {
    if (nextPage === page) return;
    fireFx("cut");
    setPage(nextPage);
    setLogsOpen(false);
    addLog(lang === "fa" ? `صفحه: ${nextPage}` : `Navigated: ${nextPage}`);
  };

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
      fireFx("save");
      addLog(lang === "fa" ? `کپی شد: ${label}` : `Copied: ${label}`);
    } catch {
      fireFx("err");
    }
  };

  const runRepoScan = () => {
    if (scanning) return;
    scanTimersRef.current.forEach(clearTimeout);
    scanTimersRef.current = [];

    fireFx("start");
    setScanning(true);
    setRevealedCount(0);
    addLog(lang === "fa" ? "اسکن مخازن متن‌باز آغاز شد." : "Open-source repo scan started.");

    REPOS.forEach((repo, i) => {
      const id = setTimeout(() => {
        sfx.tone(680 + i * 130, 1380 + i * 130, 0.07, "square", 0.08);
        setRevealedCount(i + 1);
      }, 280 * (i + 1));
      scanTimersRef.current.push(id);
    });

    const endId = setTimeout(() => {
      setScanning(false);
      setRevealedCount(99);
      fireFx("ding", lang === "fa" ? "آماده!" : "READY!");
      addLog(
        lang === "fa"
          ? `اسکن ${REPOS.length} مخزن کامل شد.`
          : `Scan completed across ${REPOS.length} repos.`
      );
    }, 280 * (REPOS.length + 1));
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

  const featuredRepos = useMemo(() => REPOS.filter((r) => r.featured), []);

  const fxClass = !reducedMotion && fxState.name ? FX_DEFS[fxState.name]?.cls || "" : "";

  const settingsGroups = [
    {
      label: t(lang, SETTINGS_COPY.lang),
      options: [
        {
          val: "fa",
          text: "فارسی",
          active: lang === "fa",
          pick: () => {
            sfx.click();
            setLang("fa");
            addLog("Language: fa");
          }
        },
        {
          val: "en",
          text: "English",
          active: lang === "en",
          pick: () => {
            sfx.click();
            setLang("en");
            addLog("Language: en");
          }
        }
      ]
    },
    {
      label: t(lang, SETTINGS_COPY.railPos),
      options: [
        {
          val: "left",
          text: t(lang, SETTINGS_COPY.options.left),
          active: railPos === "left",
          pick: () => {
            sfx.click();
            setRailPos("left");
          }
        },
        {
          val: "right",
          text: t(lang, SETTINGS_COPY.options.right),
          active: railPos === "right",
          pick: () => {
            sfx.click();
            setRailPos("right");
          }
        },
        {
          val: "bottom",
          text: t(lang, SETTINGS_COPY.options.bottom),
          active: railPos === "bottom",
          pick: () => {
            sfx.click();
            setRailPos("bottom");
          }
        }
      ]
    },
    {
      label: t(lang, SETTINGS_COPY.railLabels),
      options: [
        {
          val: true,
          text: t(lang, SETTINGS_COPY.options.show),
          active: showLabels,
          pick: () => {
            sfx.click();
            setShowLabels(true);
          }
        },
        {
          val: false,
          text: t(lang, SETTINGS_COPY.options.hide),
          active: !showLabels,
          pick: () => {
            sfx.click();
            setShowLabels(false);
          }
        }
      ]
    },
    {
      label: t(lang, SETTINGS_COPY.sfx),
      options: [
        {
          val: false,
          text: t(lang, SETTINGS_COPY.options.on),
          active: !muted,
          pick: () => {
            sfx.setMuted(false);
            setMuted(false);
            sfx.click();
          }
        },
        {
          val: true,
          text: t(lang, SETTINGS_COPY.options.off),
          active: muted,
          pick: () => {
            sfx.setMuted(true);
            setMuted(true);
          }
        }
      ]
    },
    {
      label: t(lang, SETTINGS_COPY.motion),
      options: [
        {
          val: false,
          text: t(lang, SETTINGS_COPY.options.full),
          active: !reducedMotion,
          pick: () => {
            sfx.click();
            setReducedMotion(false);
          }
        },
        {
          val: true,
          text: t(lang, SETTINGS_COPY.options.reduced),
          active: reducedMotion,
          pick: () => {
            sfx.click();
            setReducedMotion(true);
          }
        }
      ]
    }
  ];

  return (
    <div
      className={`relative w-full h-dvh min-h-[480px] overflow-hidden bg-[#0A0A0D] text-[#F2EDE0] ${
        reducedMotion ? "reduced-motion" : ""
      }`}
    >
      {/* Pre-baked static night-alley graffiti wall */}
      <GraffitiBg />

      {/* Startup Dimension Jump Loading Overlay */}
      {booting && <DimensionLoader lang={lang} onFinish={handleFinishBoot} />}

      {/* Main App Window Shell */}
      <div className={`relative z-10 h-full w-full max-w-full overflow-hidden flex flex-col ${fxClass}`}>
        {/* Top Bar (44px, dark rail, magenta bottom border) */}
        <header
          dir="ltr"
          className="ui-noselect flex items-center justify-between h-[46px] flex-none bg-[#050507] border-b-2 border-[#FF2E93] overflow-hidden"
        >
          <div className="flex items-center gap-2 sm:gap-3 px-2.5 sm:px-4 min-w-0">
            <button
              type="button"
              onClick={() => handleNavigate("home")}
              className="text-left focus-visible:outline-[#00E5FF] truncate"
              style={{
                fontFamily: "var(--font-glitch)",
                fontSize: "clamp(18px, 5vw, 24px)",
                lineHeight: 1,
                color: "#F2EDE0",
                textShadow: "2px 0 #FF2E93, -2px 0 #00E5FF"
              }}
            >
              {BRAND.mark}
            </button>
            <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono font-bold bg-[#FFE600] text-[#0A0A0D] skew-x-[-8deg]">
              OPEN-SOURCE DEV
            </span>
          </div>

          <div className="flex items-stretch h-full shrink-0">
            <button
              type="button"
              onClick={() => {
                sfx.click();
                toggle();
              }}
              aria-label={lang === "fa" ? "تغییر زبان به انگلیسی" : "Switch language to Persian"}
              title={lang === "fa" ? "English" : "فارسی"}
              className="w-[42px] sm:w-[46px] h-full flex items-center justify-center font-mono text-xs font-bold text-[#F2EDE0] hover:text-[#00E5FF] border-l border-[#1C1C24]"
            >
              {lang === "fa" ? "EN" : "FA"}
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? "Unmute sound effects" : "Mute sound effects"}
              title={muted ? "Sound: OFF" : "Sound: ON"}
              className={`w-[42px] sm:w-[46px] h-full flex items-center justify-center border-l border-[#1C1C24] ${
                muted ? "text-[#FF2E93]" : "text-[#F2EDE0] hover:text-[#FFE600]"
              }`}
            >
              {muted ? <IconSoundOff className="size-4" /> : <IconSoundOn className="size-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                sfx.noise(420, 2200, 0.14, 0.16);
                setLogsOpen((v) => !v);
              }}
              aria-label={lang === "fa" ? "لاگ و ترمینال" : "Toggle Logs & CLI"}
              title="Logs / CLI (Ctrl+L)"
              className={`w-[42px] sm:w-[46px] h-full flex items-center justify-center border-l border-[#1C1C24] ${
                logsOpen ? "bg-[#00E5FF] text-[#0A0A0D]" : "text-[#F2EDE0] hover:text-[#00E5FF]"
              }`}
            >
              <IconLogs className="size-4" />
            </button>

            <a
              href={SOCIALS[0].href}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              title="GitHub @mahdyarmonfared"
              onClick={() => {
                fireFx("jump", lang === "fa" ? "گیت‌هاب!" : "GITHUB!");
              }}
              className="w-[44px] sm:w-[48px] h-full flex items-center justify-center bg-[#FF2E93] text-[#0A0A0D] hover:bg-[#FFE600]"
            >
              <IconGithub className="size-4.5" />
            </a>
          </div>
        </header>

        {/* Body + Configurable Icon Rail */}
        <div
          className={`sv-body ${
            railPos === "right" ? "pos-right" : railPos === "bottom" ? "pos-bottom" : ""
          }`}
        >
          {/* Side/Bottom Icon Rail */}
          <nav className="sv-rail ui-noselect sv-scroll" aria-label={lang === "fa" ? "بخش‌ها" : "Navigation"}>
            {NAV_ITEMS.map((item) => {
              const IconComp = NAV_ICONS[item.id];
              const isCurrent = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`sv-nav ${item.push ? "sv-push" : ""}`}
                  aria-label={t(lang, item.label)}
                  title={t(lang, item.label)}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => handleNavigate(item.id)}
                >
                  <IconComp className="size-6 shrink-0" />
                  {showLabels && <span className="truncate max-w-full">{t(lang, item.label)}</span>}
                </button>
              );
            })}
          </nav>

          {/* Main Scrollable Viewport */}
          <main
            dir={lang === "fa" ? "rtl" : "ltr"}
            className="sv-scroll flex-1 min-w-0 min-h-0 overflow-y-auto overflow-x-hidden p-3 sm:p-6 lg:px-8 pb-8"
          >
            {/* PAGE: HOME */}
            {page === "home" && (
              <div className="sv-page max-w-6xl mx-auto">
                {/* Identity Status Banner */}
                <div className="sv-box flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-col gap-1 min-w-0">
                    <span
                      className="text-xl sm:text-2xl text-[#FFE600]"
                      style={{
                        fontFamily: lang === "fa" ? "var(--font-display-fa)" : "var(--font-display-en)",
                        letterSpacing: lang === "en" ? "1px" : "normal"
                      }}
                    >
                      {t(lang, HOME_COPY.bannerTitle)}
                    </span>
                    <p className="text-xs sm:text-sm text-[#CFC9E0] max-w-xl">
                      {t(lang, HOME_COPY.bannerSub)}
                    </p>
                    <bdi
                      dir="ltr"
                      className="font-mono text-xs font-bold text-[#00E5FF] mt-0.5"
                      style={{ textAlign: lang === "fa" ? "right" : "left" }}
                    >
                      github.com/{BRAND.githubHandle} · {REPOS.length} OPEN-SOURCE REPOS
                    </bdi>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="sv-btn"
                      onClick={() => handleNavigate("repos")}
                      style={{ background: "#FFE600", boxShadow: "-4px 4px 0 #FF2E93" }}
                    >
                      {t(lang, HOME_COPY.ctaRepos)}
                    </button>
                    <a
                      href={SOCIALS[0].href}
                      target="_blank"
                      rel="noreferrer"
                      className="sv-btn"
                      style={{ background: "#00E5FF", boxShadow: "-4px 4px 0 #FF2E93" }}
                    >
                      <IconGithub className="size-4" />
                      <span>{t(lang, HOME_COPY.ctaGithub)}</span>
                    </a>
                    <button
                      type="button"
                      className="sv-btn sv-btn-icon"
                      aria-label={t(lang, HOME_COPY.quickLogs)}
                      title={t(lang, HOME_COPY.quickLogs)}
                      onClick={() => {
                        sfx.noise(420, 2200, 0.14, 0.16);
                        setLogsOpen((v) => !v);
                      }}
                    >
                      <IconLogs />
                    </button>
                  </div>
                </div>

                {/* Section Headline & Quick Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h1 className="sv-h">{t(lang, HOME_COPY.heading)}</h1>

                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      className="sv-btn"
                      onClick={runRepoScan}
                      style={{ background: "#FF2E93", boxShadow: "-4px 4px 0 #FFE600" }}
                    >
                      <IconScan className="size-4" />
                      <span>{t(lang, HOME_COPY.ctaScan)}</span>
                    </button>
                    <button
                      type="button"
                      className="sv-btn"
                      onClick={() => handleNavigate("about")}
                      style={{ background: "#B6FF3B" }}
                    >
                      {t(lang, ABOUT_COPY.title)}
                    </button>
                  </div>
                </div>

                {/* Animated Scan Progress Strip */}
                {scanning && (
                  <div
                    role="status"
                    className="flex items-center gap-3.5 bg-[#050507] border-2 border-[#F2EDE0] shadow-[-5px_5px_0_#00E5FF] px-3.5 py-2"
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
                          background: "repeating-linear-gradient(90deg, #FFE600 0 12px, transparent 12px 16px)"
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Featured Spider-Verse Cards Grid */}
                <div
                  className="grid gap-4 sm:gap-6 ps-1"
                  style={{
                    gridTemplateColumns: "repeat(auto-fill, minmax(clamp(142px, 21vw, 225px), 1fr))"
                  }}
                >
                  {featuredRepos.map((repo, idx) => (
                    <RepoCard
                      key={repo.id}
                      repo={repo}
                      lang={lang}
                      scanning={scanning}
                      revealed={idx < revealedCount}
                      selected={selectedRepo?.id === repo.id}
                      onClick={(r) => {
                        sfx.click();
                        setSelectedRepo(r);
                        addLog(`${lang === "fa" ? "مشاهده" : "Opened"}: ${r.name}`);
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* PAGE: REPOS (All 7 Open-Source Repositories) */}
            {page === "repos" && (
              <div className="sv-page max-w-6xl mx-auto">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h1 className="sv-h">
                    {lang === "fa" ? "مخازن و ابزارهای متن‌باز" : "OPEN-SOURCE REPOSITORIES"}
                  </h1>
                  <button
                    type="button"
                    className="sv-btn"
                    onClick={runRepoScan}
                    style={{ background: "#00E5FF", boxShadow: "-4px 4px 0 #FF2E93" }}
                  >
                    <IconScan className="size-4" />
                    <span>{t(lang, HOME_COPY.ctaScan)}</span>
                  </button>
                </div>

                {/* Search & Category Filter Box */}
                <div className="sv-box flex flex-wrap items-center gap-3 justify-between">
                  <div className="flex flex-wrap gap-2">
                    {REPO_CATEGORIES.map((cat) => {
                      const active = activeCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            sfx.click();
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
                    placeholder={lang === "fa" ? "جستجو در نام یا ابزار…" : "Filter by name or stack…"}
                    aria-label={lang === "fa" ? "جستجوی مخازن" : "Search repositories"}
                    className="sv-field w-full sm:w-64 text-sm"
                  />
                </div>

                {scanning && (
                  <div
                    role="status"
                    className="flex items-center gap-3.5 bg-[#050507] border-2 border-[#F2EDE0] shadow-[-5px_5px_0_#00E5FF] px-3.5 py-2"
                  >
                    <span className="font-bold text-xs sm:text-sm whitespace-nowrap">
                      {lang === "fa"
                        ? `در حال بررسی… ${Math.min(revealedCount, REPOS.length)} / ${REPOS.length}`
                        : `Scanning… ${Math.min(revealedCount, REPOS.length)} / ${REPOS.length}`}
                    </span>
                    <div className="flex-1 h-3.5 bg-[#15151B]">
                      <div
                        className="h-full"
                        style={{
                          width: `${Math.round((Math.min(revealedCount, REPOS.length) / REPOS.length) * 100)}%`,
                          background: "repeating-linear-gradient(90deg, #FFE600 0 12px, transparent 12px 16px)"
                        }}
                      />
                    </div>
                  </div>
                )}

                {filteredRepos.length === 0 ? (
                  <div className="sv-box text-center py-10">
                    <p className="text-lg font-bold text-[#FF2E93]">
                      {lang === "fa" ? "مخزنی با این فیلتر پیدا نشد." : "No matching repositories found."}
                    </p>
                    <button
                      type="button"
                      className="sv-btn mt-4"
                      onClick={() => {
                        fireFx("rewind");
                        setActiveCategory("all");
                        setSearchQuery("");
                      }}
                      style={{ background: "#FFE600" }}
                    >
                      {lang === "fa" ? "بازنشانی فیلترها" : "RESET FILTERS"}
                    </button>
                  </div>
                ) : (
                  <div
                    className="grid gap-4 sm:gap-6 ps-1"
                    style={{
                      gridTemplateColumns: "repeat(auto-fill, minmax(clamp(142px, 21vw, 225px), 1fr))"
                    }}
                  >
                    {filteredRepos.map((repo, idx) => (
                      <RepoCard
                        key={repo.id}
                        repo={repo}
                        lang={lang}
                        scanning={scanning}
                        revealed={idx < revealedCount}
                        selected={selectedRepo?.id === repo.id}
                        onClick={(r) => {
                          sfx.click();
                          setSelectedRepo(r);
                          addLog(`${lang === "fa" ? "مشاهده" : "Opened"}: ${r.name}`);
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PAGE: ABOUT (Essential-Only Open-Source Developer Dossier) */}
            {page === "about" && (
              <div className="sv-page max-w-2xl mx-auto">
                <h1 className="sv-h">{t(lang, ABOUT_COPY.title)}</h1>

                <div className="sv-box flex flex-col gap-3">
                  <bdi
                    dir="ltr"
                    className="text-4xl sm:text-5xl text-[#F2EDE0]"
                    style={{
                      fontFamily: "var(--font-glitch)",
                      textAlign: lang === "fa" ? "right" : "left",
                      textShadow: "2px 0 #FF2E93, -2px 0 #00E5FF"
                    }}
                  >
                    {BRAND.mark}
                  </bdi>

                  <p className="text-base sm:text-lg font-bold text-[#FFE600]">
                    {t(lang, ABOUT_COPY.lead)}
                  </p>

                  <p className="selectable text-sm sm:text-base leading-relaxed text-[#CFC9E0]">
                    {t(lang, ABOUT_COPY.bio)}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {ABOUT_COPY.facts.map((f, i) => (
                      <div
                        key={i}
                        className="flex flex-col gap-0.5 bg-[#050507] border-2 border-[#2A2A35] px-3 py-2"
                      >
                        <span className="font-mono text-[11px] font-bold text-[#00E5FF]">
                          {t(lang, f.k)}
                        </span>
                        <span className="text-sm font-bold text-[#F2EDE0]">{t(lang, f.v)}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Essential Direct Links & Email */}
                <div className="sv-box flex flex-col gap-3" style={{ boxShadow: "-6px 6px 0 #00E5FF" }}>
                  <h2
                    className="text-xl text-[#FFE600]"
                    style={{ fontFamily: lang === "fa" ? "var(--font-display-fa)" : "var(--font-display-en)" }}
                  >
                    {t(lang, ABOUT_COPY.contactTitle)}
                  </h2>

                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#050507] border-2 border-[#F2EDE0] px-3 py-2">
                    <bdi dir="ltr" className="selectable font-mono text-xs sm:text-sm font-bold text-[#F2EDE0]">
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

                  <div className="flex flex-wrap gap-3 pt-1">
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
            )}

            {/* PAGE: SETTINGS (Direct Spider-Verse Config Panel) */}
            {page === "settings" && (
              <div className="sv-page max-w-3xl mx-auto">
                <h1 className="sv-h">{t(lang, SETTINGS_COPY.title)}</h1>

                <div className="flex flex-col gap-4">
                  {settingsGroups.map((group, idx) => (
                    <div
                      key={idx}
                      className="sv-box flex flex-wrap items-center justify-between gap-3"
                    >
                      <span
                        className="text-xl sm:text-2xl text-[#F2EDE0]"
                        style={{
                          fontFamily:
                            lang === "fa" ? "var(--font-display-fa)" : "var(--font-display-en)"
                        }}
                      >
                        {group.label}
                      </span>

                      <div className="flex flex-wrap gap-2.5">
                        {group.options.map((opt) => (
                          <button
                            key={String(opt.val)}
                            type="button"
                            aria-pressed={opt.active ? "true" : "false"}
                            onClick={opt.pick}
                            className="sv-btn text-xs sm:text-sm"
                            style={{
                              background: opt.active ? "#FFE600" : "#1A1A22",
                              color: opt.active ? "#0A0A0D" : "#F2EDE0",
                              borderColor: opt.active ? "#0A0A0D" : "#F2EDE0"
                            }}
                          >
                            {opt.text}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}

                  {/* Interactive Glitch Test Bench */}
                  <div
                    className="sv-box flex flex-col gap-3"
                    style={{ boxShadow: "-6px 6px 0 #00E5FF" }}
                  >
                    <span
                      className="text-xl text-[#FFE600]"
                      style={{
                        fontFamily:
                          lang === "fa" ? "var(--font-display-fa)" : "var(--font-display-en)"
                      }}
                    >
                      {t(lang, SETTINGS_COPY.fxPlayground)}
                    </span>
                    <div className="flex flex-wrap gap-2.5" dir="ltr">
                      {["jump", "start", "ding", "wipe", "rewind", "err"].map((fx) => (
                        <button
                          key={fx}
                          type="button"
                          onClick={() => fireFx(fx)}
                          className="sv-btn text-xs font-mono uppercase"
                          style={{ background: "#FF2E93", boxShadow: "-4px 4px 0 #FFE600" }}
                        >
                          {fx}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Repo Dossier Modal */}
      <RepoModal
        repo={selectedRepo}
        lang={lang}
        onClose={() => {
          sfx.click();
          setSelectedRepo(null);
        }}
        onCopyClone={(r) => handleCopyText(r.clone, `${r.name} clone`)}
      />

      {/* Slide-out Logs & CLI Drawer */}
      <LogTerminalDrawer
        open={logsOpen}
        onClose={() => setLogsOpen(false)}
        logs={logs}
        onClearLogs={() =>
          setLogs([
            {
              text: lang === "fa" ? "لاگ‌ها پاک شدند." : "Logs cleared.",
              time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
            }
          ])
        }
        railPos={railPos}
        lang={lang}
        onNavigate={handleNavigate}
        onOpenRepo={(r) => {
          setLogsOpen(false);
          setSelectedRepo(r);
          fireFx("ding");
        }}
        onToggleLang={toggle}
        onTriggerFx={fireFx}
        onLog={addLog}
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
      <AppShell />
    </LangProvider>
  );
}
