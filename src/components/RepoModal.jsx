import { useEffect } from "react";
import { t } from "../content.js";
import { IconClose, IconCopy, IconExternal, IconGithub } from "./Icons.jsx";

export function RepoModal({ repo, lang, onClose, onCopyClone }) {
  useEffect(() => {
    if (!repo) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [repo, onClose]);

  if (!repo) return null;

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-3 sm:p-6 bg-[#050507]/85"
      role="dialog"
      aria-modal="true"
      aria-label={repo.name}
      onClick={onClose}
    >
      <div
        className="sv-box sv-scroll relative w-full max-w-2xl max-h-[88dvh] overflow-y-auto flex flex-col gap-4"
        style={{
          borderColor: "#F2EDE0",
          boxShadow: `-8px 8px 0 ${repo.color}`
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header band */}
        <div className="flex items-start justify-between gap-3 border-b-2 border-[#2A2A35] pb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="flex-none size-14 flex items-center justify-center border-2 border-black"
              style={{
                background: repo.color,
                boxShadow: `-4px 4px 0 ${repo.color2}`,
                fontFamily: "var(--font-spray)",
                fontSize: "24px",
                color: "#F2EDE0",
                textShadow: "2px 2px 0 #000"
              }}
            >
              <bdi dir="ltr">{repo.initials}</bdi>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  className="text-2xl sm:text-3xl text-[#F2EDE0] leading-none truncate"
                  style={{
                    fontFamily: "var(--font-display-en)",
                    letterSpacing: "1px",
                    textShadow: "2px 0 #FF2E93, -2px 0 #00E5FF"
                  }}
                >
                  <bdi dir="ltr">{repo.name}</bdi>
                </h2>
                <span className="px-2 py-0.5 text-[11px] font-bold font-mono bg-[#B6FF3B] text-[#0A0A0D] skew-x-[-8deg]">
                  <bdi dir="ltr">{repo.license}</bdi>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#00E5FF] font-bold mt-1">
                {t(lang, repo.kind)} · {repo.year}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === "fa" ? "بستن" : "Close"}
            className="sv-btn sv-btn-icon shrink-0"
            style={{ background: "#FF2E93", color: "#0A0A0D", boxShadow: "-3px 3px 0 #FFE600" }}
          >
            <IconClose />
          </button>
        </div>

        {/* Summary */}
        <p className="selectable text-sm sm:text-base leading-relaxed text-[#F2EDE0]">
          {t(lang, repo.summary)}
        </p>

        {/* Key Highlights */}
        <div className="flex flex-col gap-2 bg-[#050507] border-2 border-[#2A2A35] p-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#FFE600]">
            {lang === "fa" ? "// ویژگی‌های فنی" : "// CORE HIGHLIGHTS"}
          </span>
          <ul className="space-y-1.5 text-xs sm:text-sm text-[#CFC9E0]">
            {repo.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#00E5FF] font-mono font-bold mt-0.5">&gt;</span>
                <span>{t(lang, item)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-2">
          {repo.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-mono font-bold bg-[#1A1A22] text-[#F2EDE0] border-2 border-[#2E2E3A]"
            >
              <bdi dir="ltr">{tech}</bdi>
            </span>
          ))}
        </div>

        {/* Git Clone Command Box */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-[#050507] border-2 border-[#00E5FF] p-2.5">
          <code className="selectable flex-1 font-mono text-xs text-[#00E5FF] overflow-x-auto whitespace-nowrap px-1" dir="ltr">
            <bdi dir="ltr">{repo.clone}</bdi>
          </code>
          <button
            type="button"
            onClick={() => onCopyClone(repo)}
            className="sv-btn shrink-0 text-xs"
            style={{ background: "#B6FF3B", color: "#0A0A0D", boxShadow: "-3px 3px 0 #FF2E93", minHeight: "38px" }}
          >
            <IconCopy className="size-3.5" />
            <span>{lang === "fa" ? "کپی دستور کلون" : "COPY CLONE"}</span>
          </button>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-3">
            <a
              href={repo.github}
              target="_blank"
              rel="noreferrer"
              className="sv-btn"
              style={{ background: "#FFE600", color: "#0A0A0D", boxShadow: "-4px 4px 0 #FF2E93" }}
            >
              <IconGithub className="size-4" />
              <span>{lang === "fa" ? "مشاهده در گیت‌هاب" : "VIEW ON GITHUB"}</span>
              <IconExternal className="size-3.5" />
            </a>

            {repo.docsUrl && (
              <a
                href={repo.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="sv-btn"
                style={{ background: "#00E5FF", color: "#0A0A0D", boxShadow: "-4px 4px 0 #FF2E93" }}
              >
                <span>{lang === "fa" ? "صفحه رسمی" : "PROJECT SITE"}</span>
                <IconExternal className="size-3.5" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="sv-btn"
            style={{ background: "#1A1A22", color: "#F2EDE0", borderColor: "#F2EDE0", boxShadow: "-3px 3px 0 #00E5FF" }}
          >
            {lang === "fa" ? "بستن (Esc)" : "CLOSE (Esc)"}
          </button>
        </div>
      </div>
    </div>
  );
}
