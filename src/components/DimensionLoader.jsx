import { useEffect, useRef } from "react";

export function DimensionLoader({ lang, onFinish }) {
  const finishRef = useRef(onFinish);
  finishRef.current = onFinish;

  useEffect(() => {
    const finish = () => finishRef.current?.();
    const onKey = (e) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        finish();
      }
    };
    window.addEventListener("keydown", onKey);
    const timer = setTimeout(finish, 1450);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      onClick={onFinish}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0A0A0D] text-[#F2EDE0] cursor-pointer select-none"
      role="status"
      aria-label={lang === "fa" ? "در حال ورود به پورتفولیو" : "Entering portfolio"}
    >
      {/* Pre-baked rings + halftone wall backdrop */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 640 420"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="ldbrick" width="100" height="50" patternUnits="userSpaceOnUse">
            <path
              d="M0 0H100M0 25H100M0 50H100M50 0V25M0 25V50M100 25V50"
              stroke="#15151C"
              strokeWidth="2"
              fill="none"
            />
          </pattern>
          <radialGradient id="ldvig" cx="50%" cy="45%" r="65%">
            <stop offset="35%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.82" />
          </radialGradient>
        </defs>
        <rect width="640" height="420" fill="url(#ldbrick)" />
        <g opacity="0.38" fill="none" strokeLinecap="round" strokeLinejoin="round">
          <text
            x="28"
            y="108"
            fontFamily="'Permanent Marker', cursive"
            fontSize="58"
            fill="#FF2E93"
            fillOpacity="0.3"
            stroke="none"
            transform="rotate(-8 28 108)"
          >
            monfared
          </text>
          <text
            x="22"
            y="102"
            fontFamily="'Permanent Marker', cursive"
            fontSize="58"
            stroke="#00E5FF"
            strokeWidth="2"
            transform="rotate(-8 22 102)"
          >
            monfared
          </text>
          <path d="M470 60l12-34 18 22 18-32 18 32 18-22 12 34z" stroke="#FFE600" strokeWidth="3" />
          <text
            x="56"
            y="362"
            fontFamily="'Permanent Marker', cursive"
            fontSize="30"
            fill="#FFE600"
            stroke="none"
            transform="rotate(-4 56 362)"
          >
            OPEN SOURCE
          </text>
          <text
            x="455"
            y="388"
            fontFamily="'Permanent Marker', cursive"
            fontSize="30"
            fill="#00E5FF"
            stroke="none"
            transform="rotate(3 455 388)"
          >
            &lt;CLI /&gt;
          </text>
          <path d="M520 250l-30 52h26l-18 48 50-66h-28l22-34z" stroke="#FFE600" strokeWidth="3" />
          <path d="M560 120l26 26M586 120l-26 26" stroke="#FF2E93" strokeWidth="4" />
        </g>
        <rect width="640" height="420" fill="url(#ldvig)" />

        <g fill="none">
          <g className="ld-ring">
            <circle
              cx="320"
              cy="190"
              r="132"
              stroke="#00E5FF"
              strokeWidth="3"
              strokeDasharray="34 18 6 18"
              opacity="0.8"
            />
            <circle
              cx="320"
              cy="190"
              r="104"
              stroke="#FFE600"
              strokeWidth="2"
              strokeDasharray="10 14"
              opacity="0.55"
            />
          </g>
          <g className="ld-ring2">
            <circle
              cx="320"
              cy="190"
              r="118"
              stroke="#FF2E93"
              strokeWidth="3"
              strokeDasharray="60 22 14 22"
              opacity="0.8"
            />
            <circle
              cx="320"
              cy="190"
              r="150"
              stroke="#F2EDE0"
              strokeWidth="1.5"
              strokeDasharray="4 20"
              opacity="0.45"
            />
          </g>
          <g className="ld-pulse">
            <circle cx="320" cy="190" r="140" stroke="#F2EDE0" strokeWidth="6" />
            <circle cx="320" cy="190" r="128" stroke="#00E5FF" strokeWidth="3" />
            <circle cx="320" cy="190" r="152" stroke="#FF2E93" strokeWidth="3" />
          </g>
        </g>
      </svg>

      {/* Glitch split center wordmark */}
      <div className="relative z-10 flex flex-col items-center px-4" dir="ltr">
        <div className="ld-lg" aria-hidden="true">
          <span className="ld-l0">MONFARED</span>
          <span className="ld-lc">MONFARED</span>
          <span className="ld-lm">MONFARED</span>
          <span className="ld-s1">MONFARED</span>
          <span className="ld-s2">MONFARED</span>
          <span className="ld-s3">MONFARED</span>
        </div>

        <p
          dir={lang === "fa" ? "rtl" : "ltr"}
          className="mt-6 text-center text-xl sm:text-2xl text-[#F2EDE0]"
          style={{
            fontFamily: lang === "fa" ? "var(--font-display-fa)" : "var(--font-display-en)",
            textShadow: "2px 0 #FF2E93, -2px 0 #00E5FF"
          }}
        >
          {lang === "fa" ? "در حال پرش به دنیای متن‌باز…" : "JUMPING TO OPEN SOURCE…"}
        </p>

        <div className="mt-4 w-56 sm:w-72 h-3.5 bg-[#15151B] border-2 border-[#F2EDE0]">
          <div className="ld-fill" />
        </div>
      </div>

      {/* Scatter glitch blocks */}
      <span className="ld-blk" style={{ left: "10%", top: "24%", width: "38px", height: "12px", background: "#00E5FF" }} />
      <span className="ld-blk" style={{ left: "80%", top: "20%", width: "52px", height: "10px", background: "#FF2E93", animationDelay: "120ms" }} />
      <span className="ld-blk" style={{ left: "68%", top: "56%", width: "24px", height: "24px", background: "#FFE600", animationDelay: "240ms" }} />
      <span className="ld-blk" style={{ left: "22%", top: "62%", width: "60px", height: "8px", background: "#F2EDE0", animationDelay: "60ms" }} />
      <span className="ld-blk" style={{ left: "86%", top: "45%", width: "18px", height: "40px", background: "#00E5FF", animationDelay: "180ms" }} />

      {/* Bottom corner zone label + skip hint */}
      <div
        dir="ltr"
        className="absolute left-4 bottom-3 text-base tracking-widest text-[#A8A4BD] whitespace-nowrap"
        style={{ fontFamily: "var(--font-display-en)" }}
      >
        <span className="ld-za">ZONE A // INIT</span>
        <span className="ld-zb absolute left-0 top-0 whitespace-nowrap">ZONE B // READY</span>
      </div>
      <div className="absolute right-4 bottom-3 text-xs font-mono text-[#CFC9E0]">
        {lang === "fa" ? "کلیک یا Esc برای رد کردن" : "Click / Esc to skip"}
      </div>

      {/* Scanlines & sweep */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "repeating-linear-gradient(0deg, rgba(0,0,0,0.3) 0 2px, transparent 2px 4px)" }}
      />
      <div aria-hidden="true" className="ld-sweep" />
    </div>
  );
}
