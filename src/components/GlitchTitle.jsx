export function GlitchWord({ text, isFa = false, variant = "white", size = "hero" }) {
  const isLoader = size === "loader";
  const fontClass = isFa ? "gt-font-fa" : "gt-font-en";
  const sizeClass = isLoader ? "gt-size-loader" : "gt-size-hero";
  const colorClass = variant === "yellow" ? "gt-yellow" : "gt-white";

  return (
    <span className={`gt-wrap ${fontClass} ${sizeClass} ${colorClass}`}>
      <span className="gt-layer gt-l0">{text}</span>
      <span className="gt-layer gt-lc" aria-hidden="true">
        {text}
      </span>
      <span className="gt-layer gt-lm" aria-hidden="true">
        {text}
      </span>
      <span className="gt-layer gt-s1" aria-hidden="true">
        {text}
      </span>
      <span className="gt-layer gt-s2" aria-hidden="true">
        {text}
      </span>
      <span className="gt-layer gt-s3" aria-hidden="true">
        {text}
      </span>
    </span>
  );
}

export function GlitchTitle({ isFa = false, size = "hero", className = "" }) {
  const topText = isFa ? "مهدیار" : "MAHDYAR";
  const botText = isFa ? "منفرد" : "MONFARED";

  return (
    <div
      dir={isFa ? "rtl" : "ltr"}
      className={`inline-flex flex-col select-none ${
        isFa ? "items-start gap-1 sm:gap-2" : "items-start -space-y-1 sm:-space-y-2"
      } ${className}`}
      style={{ transform: isFa ? "skewX(4deg)" : "skewX(-5deg)" }}
    >
      <GlitchWord text={topText} isFa={isFa} variant="white" size={size} />
      <GlitchWord text={botText} isFa={isFa} variant="yellow" size={size} />
    </div>
  );
}
