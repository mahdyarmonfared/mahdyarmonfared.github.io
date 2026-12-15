import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Original street-art geometric cyber-spider animated with GSAP ScrollTrigger.
 * Climbs down/up an expanding silk web thread along the viewport edge while
 * stepping its 8 articulated legs in sync with page scroll and shooting a web pulse on click.
 */
export function SpiderScrollTracker({ lang, reducedMotion, onWebShoot }) {
  const trackRef = useRef(null);
  const threadRef = useRef(null);
  const spiderRef = useRef(null);
  const leftLegsRef = useRef([]);
  const rightLegsRef = useRef([]);
  const [webBurst, setWebBurst] = useState(false);

  useEffect(() => {
    if (reducedMotion) return;
    const track = trackRef.current;
    const thread = threadRef.current;
    const spider = spiderRef.current;
    if (!track || !thread || !spider) return;

    const ctx = gsap.context(() => {
      const updateSpider = (self) => {
        const p = self.progress; // 0 to 1
        const maxTravel = Math.max(80, window.innerHeight - 150);
        const y = p * maxTravel;

        gsap.set(thread, { height: `${Math.max(24, y + 26)}px` });
        gsap.set(spider, { y });

        // Alternating 8-leg walking stride driven strictly by scroll progress phase
        const stride = p * 44;
        leftLegsRef.current.forEach((el, i) => {
          if (!el) return;
          const phase = i % 2 === 0 ? Math.sin(stride) : -Math.sin(stride);
          gsap.set(el, { rotation: phase * 14, transformOrigin: "right center" });
        });
        rightLegsRef.current.forEach((el, i) => {
          if (!el) return;
          const phase = i % 2 === 0 ? -Math.sin(stride) : Math.sin(stride);
          gsap.set(el, { rotation: phase * 14, transformOrigin: "left center" });
        });

        // Tilt spider subtly along scroll direction
        const dirTilt = self.direction === 1 ? 0 : 180;
        gsap.to(spider, {
          rotateZ: dirTilt,
          duration: 0.25,
          ease: "steps(3)",
          overwrite: "auto"
        });
      };

      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        onUpdate: updateSpider
      });
    }, trackRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  if (reducedMotion) return null;

  const isRtl = lang === "fa";

  const handleShoot = () => {
    setWebBurst(true);
    onWebShoot?.();
    setTimeout(() => setWebBurst(false), 550);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      ref={trackRef}
      aria-hidden="true"
      className={`hidden md:block fixed top-[62px] ${
        isRtl ? "left-3 lg:left-5" : "right-3 lg:right-5"
      } bottom-6 w-12 z-20 pointer-events-none select-none`}
    >
      {/* Silk Web Anchor Thread */}
      <div
        ref={threadRef}
        className="mx-auto w-[2px]"
        style={{
          height: "28px",
          background:
            "repeating-linear-gradient(180deg, #F2EDE0 0 6px, #00E5FF 6px 10px, transparent 10px 13px)",
          boxShadow: "0 0 6px rgba(0, 229, 255, 0.45)"
        }}
      />

      {/* Original Geometric Glitch Cyber-Spider */}
      <button
        ref={spiderRef}
        type="button"
        onClick={handleShoot}
        title={isRtl ? "بازگشت به بالا" : "Web-Zip to Top"}
        className="pointer-events-auto absolute top-0 left-1/2 -translate-x-1/2 size-11 flex items-center justify-center cursor-pointer focus-visible:outline-[#00E5FF] bg-transparent border-0 p-0"
        style={{
          filter: webBurst
            ? "drop-shadow(3px 0 0 #FF2E93) drop-shadow(-3px 0 0 #00E5FF)"
            : "drop-shadow(2px 0 0 #FF2E93) drop-shadow(-2px 0 0 #00E5FF)"
        }}
      >
        <svg viewBox="0 0 64 64" className="w-10 h-10 overflow-visible">
          {/* Web-shoot radial flash */}
          {webBurst && (
            <g stroke="#FFE600" strokeWidth="2.5" strokeLinecap="round">
              <line x1="32" y1="32" x2="4" y2="8" />
              <line x1="32" y1="32" x2="60" y2="8" />
              <line x1="32" y1="32" x2="32" y2="-16" />
              <circle cx="32" cy="32" r="24" fill="none" stroke="#00E5FF" strokeDasharray="6 6" />
            </g>
          )}

          {/* Left 4 articulated street-stencil legs */}
          <g fill="none" stroke="#F2EDE0" strokeWidth="2.6" strokeLinecap="square" strokeLinejoin="miter">
            <path ref={(el) => (leftLegsRef.current[0] = el)} d="M26 26 L12 16 L6 6" />
            <path ref={(el) => (leftLegsRef.current[1] = el)} d="M25 30 L10 26 L4 18" />
            <path ref={(el) => (leftLegsRef.current[2] = el)} d="M25 35 L10 40 L5 50" />
            <path ref={(el) => (leftLegsRef.current[3] = el)} d="M26 39 L14 50 L10 60" />
          </g>

          {/* Right 4 articulated street-stencil legs */}
          <g fill="none" stroke="#F2EDE0" strokeWidth="2.6" strokeLinecap="square" strokeLinejoin="miter">
            <path ref={(el) => (rightLegsRef.current[0] = el)} d="M38 26 L52 16 L58 6" />
            <path ref={(el) => (rightLegsRef.current[1] = el)} d="M39 30 L54 26 L60 18" />
            <path ref={(el) => (rightLegsRef.current[2] = el)} d="M39 35 L54 40 L59 50" />
            <path ref={(el) => (rightLegsRef.current[3] = el)} d="M38 39 L50 50 L54 60" />
          </g>

          {/* Geometric angular body (original cyber-stencil motif) */}
          <polygon points="32,16 39,25 36,36 28,36 25,25" fill="#0A0A0D" stroke="#FF2E93" strokeWidth="2.4" />
          <polygon points="32,35 38,44 32,54 26,44" fill="#FF2E93" stroke="#0A0A0D" strokeWidth="2" />
          {/* Neon eyes */}
          <circle cx="29.5" cy="24" r="1.7" fill="#FFE600" />
          <circle cx="34.5" cy="24" r="1.7" fill="#00E5FF" />
        </svg>
      </button>
    </div>
  );
}
