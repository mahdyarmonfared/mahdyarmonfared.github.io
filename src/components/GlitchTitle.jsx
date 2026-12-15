export function GlitchWord({ text, isFa = false, variant = "white", size = "hero", align = "start" }) {
  const isLoader = size === "loader";
  const fontClass = isFa ? "gt-font-fa" : "gt-font-en";
  const sizeClass = isLoader ? "gt-size-loader" : "gt-size-hero";
  const colorClass = variant === "yellow" ? "gt-yellow" : "gt-white";
  const alignClass = align === "center" ? "gt-align-center" : "";

  return (
    <span className={`gt-wrap ${fontClass} ${sizeClass} ${colorClass} ${alignClass}`}>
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

export function GlitchTitle({ isFa = false, size = "hero", align = "start", className = "" }) {
  const topText = isFa ? "مهدیـــار" : "MAHDYAR";
  const botText = isFa ? "منـفـــرد" : "MONFARED";
  const isCenter = align === "center";

  return (
    <div
      dir={isFa ? "rtl" : "ltr"}
      className={`inline-flex flex-col select-none ${
        isCenter ? "items-center text-center" : "items-start"
      } ${isFa ? "gap-1 sm:gap-2" : "-space-y-1 sm:-space-y-2"} ${className}`}
      style={{
        transform: isCenter
          ? "skewX(-3deg)"
          : isFa
          ? "skewX(4deg)"
          : "skewX(-5deg)"
      }}
    >
      <GlitchWord text={topText} isFa={isFa} variant="white" size={size} align={align} />
      <GlitchWord text={botText} isFa={isFa} variant="yellow" size={size} align={align} />
    </div>
  );
}
