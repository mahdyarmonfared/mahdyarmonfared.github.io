/**
 * Official Red, Black & Purple geometric brand emblem (M + angular arachnid notch).
 * Designed to stay razor-sharp from 16px favicons up to hero/navbar badges.
 */
export function BrandLogo({ className = "size-9" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={`${className} shrink-0 overflow-visible`}
      aria-hidden="true"
    >
      {/* Hard Purple comic offset shadow */}
      <polygon
        points="6,10 54,4 54,52 6,58"
        fill="#8B3DFF"
      />
      {/* Matte Black shield core with Red border */}
      <polygon
        points="10,6 58,0 58,48 10,54"
        fill="#0A0A0D"
        stroke="#FF1E42"
        strokeWidth="3"
        strokeLinejoin="miter"
      />
      {/* Purple geometric left/right M-wing accent */}
      <polygon
        points="18,42 18,16 26,16 34,29 42,16 50,16 50,42 43,42 43,27 34,40 25,27 25,42"
        fill="#8B3DFF"
        transform="translate(-1.5, 1.5)"
      />
      {/* Crisp Crimson-Red angular M mark */}
      <polygon
        points="18,42 18,16 26,16 34,29 42,16 50,16 50,42 43,42 43,27 34,40 25,27 25,42"
        fill="#FF1E42"
      />
      {/* Micro Black cyber-notch & neon accent dots */}
      <polygon points="34,15 37,20 34,25 31,20" fill="#0A0A0D" />
      <circle cx="31.5" cy="19.5" r="1.4" fill="#FF1E42" />
      <circle cx="36.5" cy="19.5" r="1.4" fill="#8B3DFF" />
    </svg>
  );
}
