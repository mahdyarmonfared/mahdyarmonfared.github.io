export const FX_DEFS = {
  jump: {
    ms: 1050,
    cls: "fx-jump",
    bars: 10,
    blocks: 16,
    word: { fa: "بوم!", en: "BOOM!" },
    cols: ["#F2EDE0", "#00E5FF", "#FF2E93", "#FFE600"]
  },
  start: {
    ms: 680,
    cls: "fx-mini",
    bars: 5,
    blocks: 6,
    word: { fa: "ویژژ!", en: "SCAN!" },
    cols: ["#00E5FF", "#F2EDE0"]
  },
  ding: {
    ms: 620,
    cls: "fx-mini",
    bars: 4,
    blocks: 8,
    word: { fa: "دینگ!", en: "OPENED!" },
    cols: ["#B6FF3B", "#00E5FF"]
  },
  wipe: {
    ms: 820,
    cls: "fx-wipe",
    bars: 7,
    blocks: 0,
    word: { fa: "فِشش!", en: "WIPED!" },
    cols: ["#00E5FF", "#F2EDE0"]
  },
  rewind: {
    ms: 820,
    cls: "fx-rewind",
    bars: 8,
    blocks: 6,
    word: { fa: "برگشت!", en: "RESET!" },
    cols: ["#FFE600", "#00E5FF"],
    dir: -1
  },
  err: {
    ms: 720,
    cls: "fx-err",
    bars: 5,
    blocks: 10,
    word: { fa: "خطا!", en: "NOPE!" },
    cols: ["#FF2E93", "#F2EDE0"]
  },
  save: {
    ms: 620,
    cls: "fx-mini",
    bars: 4,
    blocks: 6,
    word: { fa: "کپی شد!", en: "COPIED!" },
    cols: ["#B6FF3B", "#FFE600"]
  },
  cut: {
    ms: 280,
    cls: "fx-cut",
    bars: 3,
    blocks: 0,
    word: null,
    cols: ["#F2EDE0", "#FF2E93"]
  }
};

// Pre-seeded deterministic bars and blocks per DESIGN.md (zero random jitter per frame)
function buildFxGeometry() {
  let s = 7;
  const r = () => (s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const out = {};

  Object.keys(FX_DEFS).forEach((k) => {
    const d = FX_DEFS[k];
    const dir = d.dir || 1;
    const bars = [];
    const blocks = [];

    for (let i = 0; i < d.bars; i++) {
      const h = 2 + r() * 7;
      const top = r() * (100 - h);
      const dx = Math.round((30 + r() * 170) * (r() < 0.5 ? -1 : 1) * dir);
      bars.push({
        top: `${top.toFixed(1)}%`,
        height: `${h.toFixed(1)}%`,
        background: d.cols[i % d.cols.length],
        "--dx": `${dx}px`,
        animationDelay: `${Math.round(r() * d.ms * 0.4)}ms`,
        animationDuration: `${Math.round(d.ms * 0.8)}ms`
      });
    }

    for (let i = 0; i < d.blocks; i++) {
      const w = 14 + Math.round(r() * 54);
      const h2 = 10 + Math.round(r() * 38);
      blocks.push({
        left: `${(r() * 94).toFixed(1)}%`,
        top: `${(r() * 92).toFixed(1)}%`,
        width: `${w}px`,
        height: `${h2}px`,
        background: d.cols[(i + 1) % d.cols.length],
        "--dx": `${Math.round((r() - 0.5) * 80)}px`,
        animationDelay: `${Math.round(r() * d.ms * 0.5)}ms`,
        animationDuration: `${Math.round(d.ms * 0.7)}ms`
      });
    }

    out[k] = { bars, blocks };
  });

  return out;
}

const FX_GEO = buildFxGeometry();

export function GlitchOverlay({ activeFx, customWord, scanLine, lang, reducedMotion }) {
  if (!activeFx && !scanLine) return null;
  const def = activeFx ? FX_DEFS[activeFx] : null;
  const geo = activeFx ? FX_GEO[activeFx] : null;
  const wordText = customWord || (def?.word ? (lang === "fa" ? def.word.fa : def.word.en) : "");

  if (reducedMotion) {
    if (!wordText) return null;
    return (
      <div
        className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 bg-[#0A0A0D] border-2 border-[#F2EDE0] px-4 py-1.5 shadow-[-4px_4px_0_#FF2E93]"
        role="status"
        aria-live="polite"
      >
        <span className="font-bold text-sm text-[#FFE600]">{wordText}</span>
      </div>
    );
  }

  return (
    <>
      {scanLine && <div aria-hidden="true" className="sv-scan" />}
      {def && geo && (
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none overflow-hidden z-50"
        >
          {geo.bars.map((b, idx) => (
            <div key={`b-${idx}`} className="sv-bar" style={b} />
          ))}
          {geo.blocks.map((k, idx) => (
            <div key={`k-${idx}`} className="sv-blk" style={k} />
          ))}
          {wordText && (
            <div className="sv-cap" role="status" aria-live="polite">
              <span className="sv-capw">{wordText}</span>
            </div>
          )}
        </div>
      )}
    </>
  );
}
