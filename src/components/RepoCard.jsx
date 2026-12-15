import { t } from "../content.js";

export function RepoCard({ repo, lang, scanning, revealed, selected, onClick, onHover }) {
  const isRevealed = !scanning || revealed;

  return (
    <button
      type="button"
      onClick={() => onClick(repo)}
      onMouseEnter={() => onHover?.()}
      aria-pressed={selected ? "true" : "false"}
      aria-label={`${repo.name} — ${t(lang, repo.kind)}`}
      className="sv-card ui-noselect cursor-pointer focus-visible:outline-[#00E5FF]"
      style={{
        background: repo.color,
        borderColor: selected ? "#FFE600" : "#000000",
        boxShadow: `-7px 8px 0 ${selected ? "#FFE600" : repo.color2}`
      }}
    >
      {/* Halftone dot print */}
      <span className="sv-dots" />

      {/* Geometric corner shape */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "-28px",
          right: "-28px",
          width: "130px",
          height: "130px",
          background: repo.color2,
          clipPath: repo.shape,
          opacity: 0.92
        }}
      />

      {/* Big tilted spray monogram */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: "36px",
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: "var(--font-spray)",
          fontSize: "54px",
          lineHeight: 1,
          color: "#F2EDE0",
          textShadow: "3px 3px 0 #000",
          transform: "rotate(-6deg)"
        }}
      >
        <bdi dir="ltr">{repo.initials}</bdi>
      </span>

      {/* Black bottom gradient fade */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "74%",
          background: "linear-gradient(to top, #000 40%, rgba(0, 0, 0, 0.88) 62%, transparent)"
        }}
      />

      {/* Bottom repo metadata */}
      <span
        style={{
          position: "absolute",
          right: "11px",
          left: "11px",
          bottom: "9px",
          display: "flex",
          flexDirection: "column",
          textAlign: lang === "fa" ? "right" : "left"
        }}
      >
        <bdi
          dir="ltr"
          style={{
            fontFamily: "var(--font-display-en)",
            fontSize: "27px",
            letterSpacing: "1px",
            lineHeight: 1.05,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            color: "#F2EDE0"
          }}
        >
          {repo.name}
        </bdi>

        <span className="text-[12px] text-[#CFC9E0] truncate mt-0.5">
          {t(lang, repo.kind)}
        </span>

        <span
          className={`line-clamp-2 ${!isRevealed ? "animate-pulse" : ""}`}
          style={{
            fontFamily: lang === "fa" ? "var(--font-body)" : "var(--font-display-en)",
            fontWeight: lang === "fa" ? 800 : 400,
            fontSize: lang === "fa" ? "13px" : "20px",
            letterSpacing: lang === "fa" ? "normal" : "0.8px",
            lineHeight: lang === "fa" ? 1.3 : 1.1,
            color: "#FFE600",
            marginTop: "3px"
          }}
        >
          {isRevealed ? t(lang, repo.tagLine) : "SCANNING... ???"}
        </span>
      </span>

      {/* Top corner skew label */}
      <span
        style={{
          position: "absolute",
          top: "8px",
          left: "7px",
          background: repo.featured ? "#B6FF3B" : "#FFE600",
          color: "#0A0A0D",
          padding: "1px 8px",
          fontWeight: 900,
          fontSize: "11px",
          transform: "skewX(-8deg)",
          fontFamily: "var(--font-mono)"
        }}
      >
        <bdi dir="ltr">{repo.badge ? t(lang, repo.badge) : repo.license}</bdi>
      </span>

      {/* Open-Source License Tag */}
      <span
        style={{
          position: "absolute",
          top: "8px",
          right: "7px",
          background: "#0A0A0D",
          color: "#00E5FF",
          border: "1.5px solid #00E5FF",
          padding: "0px 6px",
          fontWeight: 700,
          fontSize: "10px",
          transform: "skewX(-8deg)",
          fontFamily: "var(--font-mono)"
        }}
      >
        <bdi dir="ltr">{repo.year}</bdi>
      </span>
    </button>
  );
}
