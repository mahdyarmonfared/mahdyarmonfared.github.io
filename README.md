<div align="center">

<a href="https://mahdyarmonfared.github.io/">
  <img src="./docs/readme/repo-hero.svg" width="100%" alt="Mahdyar Monfared — Portfolio Website Source Repository" />
</a>

<br /><br />

<p align="center">
  <a href="https://mahdyarmonfared.github.io/"><img src="./docs/readme/btn-live.svg" width="196" alt="Live Demo" /></a>
  &nbsp;
  <a href="https://github.com/mahdyarmonfared"><img src="./docs/readme/btn-profile.svg" width="196" alt="GitHub Profile" /></a>
  &nbsp;
  <a href="https://www.linkedin.com/in/mahdyarmonfared"><img src="./docs/readme/btn-linkedin.svg" width="196" alt="LinkedIn" /></a>
  &nbsp;
  <a href="https://t.me/MahdyarMonfared"><img src="./docs/readme/btn-telegram.svg" width="196" alt="Telegram" /></a>
</p>

</div>

---

## 🧭 Overview

Source repository for **[mahdyarmonfared.github.io](https://mahdyarmonfared.github.io/)** — the personal developer portfolio of **Mahdyar Monfared** (`Open-Source Dev & Product/Web Builder`).

Built with **React 19**, **Vite 6**, **Tailwind CSS v4**, **GSAP 3 + ScrollTrigger**, **Lenis**, and a zero-asset **Web Audio API** procedural synthesizer, the site delivers a bold Spider-Verse night-alley comic UI with full **bilingual support (Persian `fa` RTL & English `en` LTR)** and zero external runtime telemetry.

---

<img src="./docs/readme/sec-features.svg" width="100%" alt="01 — UI/UX & Engine Systems" />

<br />

<img src="./docs/readme/features-grid.svg" width="100%" alt="Core Component Architecture Grid" />

### Key Engineering Details

- **Readable Rest + Periodic `steps(1)` Glitch (`GlitchTitle.jsx` / `index.css`):** English hero display renders crisp in `Bebas Neue` across `0%–73%` of each `3.4s` cycle and triggers chromatic RGB + horizontal slice `clip-path` glitches during `74%–92%`; Persian renders with Kashida-stretched **`مهدیـــار` / `منـفـــرد`** in `Lalezar`.
- **GSAP Walking & Web-Shooting Spider (`SpiderScrollTracker.jsx`):** Tracks scroll progress along the viewport margin, articulates 8 SVG legs via `Math.sin`/`Math.cos` stride math, rotates on scroll direction changes, and triggers a `WEB ZIP!` / `تار!` burst scroll-to-top on click (automatically hidden under `prefers-reduced-motion`).
- **Single-Shot Procedural Glitch SFX (`sfx.js`):** Synthesizes dedicated one-shot Web Audio glitches per action (`nav`, `filter`, `open`, `close`, `copy`, `scan`, `jump`, `reset`, `err`, `drawer`) with persistent mute state (`localStorage`) and zero repetitive hover ticks.
- **Sticky Navigation & Mobile Drawer (`App.jsx`):** `IntersectionObserver` scroll-spy across `#hero`, `#repos`, `#about`, and `#contact`, plus responsive hamburger drawer and instant `FA` / `EN` switching.

---

<img src="./docs/readme/sec-tokens.svg" width="100%" alt="02 — Design Tokens & Fonts" />

<br />

<img src="./docs/readme/tokens-palette.svg" width="100%" alt="Palette Swatches & Bundled Fontsource Fonts" />

All typography is bundled locally via `@fontsource/*` (OFL) — zero Google Fonts CDN latency or external tracking.

---

<img src="./docs/readme/sec-repos.svg" width="100%" alt="03 — Showcased Repositories" />

All repositories are configured centrally in [`src/content.js`](./src/content.js) and searchable/filterable across `ALL`, `CLI`, `SECURITY`, and `SYSTEMS`:

| Repository | Category | Stack Highlights | License | Link |
| :--- | :--- | :--- | :---: | :--- |
| **PingPow** | Systems / Windows Desktop | `Rust`, `Tauri 2`, `React`, `TypeScript`, `Win32 NetIO` | `MIT / Apache-2.0` | [mahdyarmonfared/PingPow](https://github.com/mahdyarmonfared/PingPow) |
| **JsonMorph** | Developer Utility | `Node.js`, `Zero-Deps`, `TypeScript AST`, `Local Studio` | `MIT` | [mahdyarmonfared/json-morph](https://github.com/mahdyarmonfared/json-morph) |
| **Hol-Guard** | AI Runtime Security | `Node.js`, `AST Guard`, `MCP Protection`, `Runtime Sandbox` | `Open Source` | [mahdyarmonfared/hol-guard](https://github.com/mahdyarmonfared/hol-guard) |
| **QuickShare-QR** | CLI & Local Network | `Node.js`, `Terminal QR`, `HTTP Stream`, `Zero Config` | `MIT` | [mahdyarmonfared/quickshare-qr](https://github.com/mahdyarmonfared/quickshare-qr) |
| **CleanDrop CLI** | File Automation CLI | `Node.js`, `File System`, `Dry-Run`, `Undo History` | `MIT` | [mahdyarmonfared/cleandrop](https://github.com/mahdyarmonfared/cleandrop) |
| **Secret-Scrub** | DevSecOps Scanner | `Git Hook`, `Shannon Entropy`, `Regex Rules`, `Node.js` | `MIT` | [mahdyarmonfared/secret-scrub](https://github.com/mahdyarmonfared/secret-scrub) |
| **HashDup CLI** | Storage Utility CLI | `Node.js`, `SHA-256 Stream`, `Zero-Byte Check`, `Low RAM` | `MIT` | [mahdyarmonfared/hashdup-cli](https://github.com/mahdyarmonfared/hashdup-cli) |

---

<img src="./docs/readme/sec-dev.svg" width="100%" alt="04 — Tree, CLI & Deploy" />

### Project Structure

```text
mahdyarmonfared.github.io/
├── docs/readme/                  # Custom Spider-Verse SVGs for repository README
├── src/
│   ├── audio/sfx.js              # Single-shot Web Audio glitch synthesizer
│   ├── components/
│   │   ├── DimensionLoader.jsx   # Ring-portal animated intro loader
│   │   ├── GlitchOverlay.jsx     # Pre-seeded deterministic glitch FX layer
│   │   ├── GlitchTitle.jsx       # Bilingual hero/loader lockup
│   │   ├── GraffitiBg.jsx        # Static brick + night-alley graffiti SVG wall
│   │   ├── Icons.jsx             # Crisp inline SVG UI icons
│   │   ├── LogTerminalDrawer.jsx # Interactive CLI & event log drawer (~ / Ctrl+L)
│   │   ├── RepoCard.jsx          # Colored comic repository cards
│   │   ├── RepoModal.jsx         # Dossier modal with highlights & git clone copy
│   │   └── SpiderScrollTracker.jsx # GSAP ScrollTrigger walking cyber-spider
│   ├── context/LangContext.jsx   # Persistent FA (RTL) / EN (LTR) context
│   ├── styles/tokens.css         # CSS design tokens & shadows
│   ├── App.jsx                   # Website shell, nav, filter/scan & sections
│   ├── content.js                # Bilingual copy, socials & repository catalog
│   ├── index.css                 # Tailwind v4 + keyframe glitch definitions
│   └── main.jsx                  # Entry point & bundled fontsource imports
├── index.html                    # SEO, Open Graph & JSON-LD metadata
├── package.json                  # Scripts & dependencies (React 19, Vite 6, GSAP 3)
└── vite.config.js                # Vite build config (base: './')
```

### Built-in CLI Drawer Shortcuts

Press **`~`** or **`Ctrl + L`** anywhere on the site to open the terminal drawer and run:

- `help` — list all available commands
- `repos` / `ls` — print all open-source projects & licenses
- `open <name|index>` — inspect a repository dossier modal (e.g. `open pingpow` or `open 1`)
- `about` / `contact` — jump to About or print direct contact channels
- `lang` — switch between Persian (`fa`, RTL) and English (`en`, LTR)
- `glitch <jump|scan|open|copy|reset|err|nav|filter>` — trigger any glitch FX preset live
- `clear` — reset console output

### Local Development & Deployment

```bash
# 1. Clone the repository
git clone https://github.com/mahdyarmonfared/mahdyarmonfared.github.io.git
cd mahdyarmonfared.github.io

# 2. Install dependencies
npm install

# 3. Start local dev server
npm run dev

# 4. Build production bundle (dist/)
npm run build

# 5. Preview production build locally
npm run preview

# 6. Build and publish dist/ to gh-pages branch
npm run deploy
```

---

<div align="center">
  <a href="https://mahdyarmonfared.github.io/">
    <img src="./docs/readme/footer-repo.svg" width="100%" alt="Visit mahdyarmonfared.github.io" />
  </a>
</div>
