export function GraffitiBg() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0"
    >
      {/* Static pre-baked brick wall + open-source night-alley graffiti SVG */}
      <svg
        className="w-full h-full"
        viewBox="0 0 1400 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="sv-brick" width="160" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M0 0H160M0 40H160M0 80H160M80 0V40M0 40V80M160 40V80"
              stroke="#15151C"
              strokeWidth="3"
              fill="none"
            />
          </pattern>
          <pattern id="sv-half" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="2" fill="#2A2A33" />
          </pattern>
          <radialGradient id="sv-vig" cx="50%" cy="45%" r="68%">
            <stop offset="35%" stopColor="#000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000" stopOpacity="0.78" />
          </radialGradient>
        </defs>

        {/* Base wall & bricks */}
        <rect width="1400" height="900" fill="#0A0A0D" />
        <rect width="1400" height="900" fill="url(#sv-brick)" />
        <rect width="1400" height="900" fill="url(#sv-half)" opacity="0.14" />

        {/* Open-Source night-alley graffiti layer */}
        <g opacity="0.38" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Pasted poster: OPEN SOURCE */}
          <g transform="rotate(4 1180 220)">
            <rect
              x="1050"
              y="68"
              width="255"
              height="300"
              fill="#101015"
              stroke="#2A2A33"
              strokeWidth="3"
            />
            <rect x="1050" y="68" width="255" height="300" fill="url(#sv-half)" opacity="0.85" />
            <text
              x="1177"
              y="164"
              textAnchor="middle"
              fontFamily="'Permanent Marker', cursive"
              fontSize="42"
              fill="#FF2E93"
              stroke="none"
            >
              OPEN SRC
            </text>
            <text
              x="1177"
              y="228"
              textAnchor="middle"
              fontFamily="'Permanent Marker', cursive"
              fontSize="28"
              fill="#F2EDE0"
              stroke="none"
            >
              MIT // APACHE
            </text>
            <path d="M1085 268h185M1085 298h125" stroke="#F2EDE0" strokeWidth="4" />
          </g>

          {/* Main stacked Miles Morales-weight wall tag: MAHDYAR MONFARED */}
          <g transform="rotate(-8 110 310)">
            <text
              x="110"
              y="250"
              fontFamily="'Permanent Marker', cursive"
              fontSize="120"
              fill="#FFE600"
              fillOpacity="0.24"
              stroke="none"
            >
              mahdyar
            </text>
            <text
              x="102"
              y="244"
              fontFamily="'Permanent Marker', cursive"
              fontSize="120"
              stroke="#FF2E93"
              strokeWidth="3"
            >
              mahdyar
            </text>
            <text
              x="150"
              y="375"
              fontFamily="'Permanent Marker', cursive"
              fontSize="140"
              fill="#FF2E93"
              fillOpacity="0.28"
              stroke="none"
            >
              monfared
            </text>
            <text
              x="142"
              y="368"
              fontFamily="'Permanent Marker', cursive"
              fontSize="140"
              stroke="#00E5FF"
              strokeWidth="3.5"
            >
              monfared
            </text>
          </g>

          {/* Paint drips under tag */}
          <path d="M210 415v80M330 420v130M470 412v60M640 400v100" stroke="#FF2E93" strokeWidth="8" />
          <g fill="#FF2E93" stroke="none">
            <circle cx="210" cy="502" r="9" />
            <circle cx="330" cy="556" r="9" />
            <circle cx="470" cy="478" r="8" />
            <circle cx="640" cy="506" r="9" />
          </g>

          {/* Crown */}
          <path
            d="M520 110l22-60 32 40 34-58 34 58 32-40 22 60z"
            stroke="#FFE600"
            strokeWidth="5"
          />

          {/* Broadcast arcs */}
          <path
            d="M860 140a70 70 0 0 1 140 0M885 150a42 42 0 0 1 90 0M910 160a16 16 0 0 1 40 0"
            stroke="#00E5FF"
            strokeWidth="7"
          />
          <circle cx="930" cy="190" r="9" fill="#00E5FF" stroke="none" />

          {/* Spray arrow */}
          <path
            d="M960 600c70-90 150-30 210-110M1130 480l50 4-8 46"
            stroke="#FFE600"
            strokeWidth="7"
          />

          {/* Target crosshair */}
          <g stroke="#FF2E93" strokeWidth="5">
            <circle cx="1150" cy="720" r="62" />
            <circle cx="1150" cy="720" r="30" />
            <path d="M1150 640v40M1150 760v40M1070 720h40M1190 720h40" />
          </g>

          {/* Stencil corner label */}
          <text
            x="1260"
            y="870"
            fontFamily="'Rubik Spray Paint', sans-serif"
            fontSize="60"
            fill="#F2EDE0"
            stroke="none"
            textAnchor="end"
          >
            CLI // SYS
          </text>

          {/* Code & hex stencil tags */}
          <text
            x="70"
            y="625"
            fontFamily="'Permanent Marker', cursive"
            fontSize="48"
            fill="#FFE600"
            stroke="none"
            transform="rotate(-5 70 625)"
          >
            &lt;OPEN/&gt;
          </text>
          <text
            x="70"
            y="705"
            fontFamily="'Permanent Marker', cursive"
            fontSize="48"
            fill="#00E5FF"
            stroke="none"
            transform="rotate(-3 70 705)"
          >
            0xFF2E93
          </text>
          <text
            x="70"
            y="790"
            fontFamily="'Permanent Marker', cursive"
            fontSize="48"
            fill="#F2EDE0"
            stroke="none"
          >
            GIT PUSH
          </text>
          <path d="M60 777l255-18" stroke="#FF2E93" strokeWidth="7" />

          {/* Lightning bolt */}
          <path
            d="M690 560l-70 120h56l-40 110 120-150h-62l50-80z"
            stroke="#FFE600"
            strokeWidth="5"
          />

          {/* Crosses & tally marks */}
          <path
            d="M560 520l44 44M604 520l-44 44M1250 330l40 40M1290 330l-40 40"
            stroke="#FF2E93"
            strokeWidth="7"
          />
          <path
            d="M880 760v64M902 758v64M924 760v64M946 758v64M866 810l100-40"
            stroke="#F2EDE0"
            strokeWidth="5"
          />

          {/* 5-point star */}
          <path
            d="M760 300l22 52 56 4-43 36 14 55-49-30-49 30 14-55-43-36 56-4z"
            stroke="#00E5FF"
            strokeWidth="5"
          />

          {/* Stencil 404 */}
          <text
            x="1010"
            y="520"
            fontFamily="'Permanent Marker', cursive"
            fontSize="118"
            stroke="#FF2E93"
            strokeWidth="3"
            transform="rotate(6 1010 520)"
          >
            404
          </text>

          {/* Spray dots */}
          <g fill="#00E5FF" stroke="none">
            <circle cx="300" cy="600" r="3" />
            <circle cx="318" cy="590" r="2" />
            <circle cx="740" cy="260" r="3" />
            <circle cx="1010" cy="400" r="4" />
            <circle cx="1100" cy="610" r="3" />
            <circle cx="430" cy="700" r="2" />
          </g>
          <g fill="#FFE600" stroke="none">
            <circle cx="800" cy="500" r="3" />
            <circle cx="580" cy="300" r="4" />
            <circle cx="1260" cy="560" r="3" />
            <circle cx="200" cy="200" r="3" />
            <circle cx="660" cy="820" r="3" />
          </g>
        </g>

        {/* Dark vignette */}
        <rect width="1400" height="900" fill="url(#sv-vig)" />
      </svg>
    </div>
  );
}
