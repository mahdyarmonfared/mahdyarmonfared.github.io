export const t = (lang, b) => (lang === "fa" ? b.fa : b.en);

export const BRAND = {
  first: "MAHDYAR",
  last: "MONFARED",
  mark: "MAHDYAR MONFARED",
  full: { en: "Mahdyar Monfared", fa: "مهدیار منفرد" },
  role: { en: "OPEN-SOURCE & PRODUCT BUILDER", fa: "توسعه‌دهنده متن‌باز و سازنده محصول" },
  email: "mahdyar.monfared09@gmail.com",
  githubHandle: "mahdyarmonfared"
};

export const SOCIALS = [
  { id: "github", label: "GitHub", handle: "@mahdyarmonfared", href: "https://github.com/mahdyarmonfared" },
  { id: "linkedin", label: "LinkedIn", handle: "in/mahdyarmonfared", href: "https://www.linkedin.com/in/mahdyarmonfared" },
  { id: "telegram", label: "Telegram", handle: "@MahdyarMonfared", href: "https://t.me/MahdyarMonfared" }
];

export const NAV_ITEMS = [
  { id: "hero", label: { fa: "خانه", en: "Home" } },
  { id: "repos", label: { fa: "مخازن", en: "Open Source" } },
  { id: "about", label: { fa: "درباره من", en: "About" } },
  { id: "contact", label: { fa: "تماس", en: "Contact" } }
];

export const HOME_COPY = {
  kicker: {
    fa: "مهدیار منفرد · متن‌باز، اپ‌های ویندوز، وب و پروداکت",
    en: "OPEN-SOURCE & PRODUCT BUILDER // WINDOWS, WEB & CLI"
  },
  bannerSub: {
    fa: "ساخت پروژه‌های متن‌باز (اپلیکیشن‌های ویندوز، اپ و وب‌سایت، ابزارهای CLI و امنیت زمان اجرا) با ایده‌های تازه و رابط کاربری (UI) متفاوت — در کنار کار روی پروداکت‌ها و وب‌سایت‌های واقعی برای راحت‌تر کردن کارها.",
    en: "Shipping open-source Windows apps, websites, CLI utilities & runtime security guards with fresh UIs and bold ideas — alongside real-world products and websites built to make work easier."
  },
  ctaRepos: { fa: "مشاهده پروژه‌ها", en: "Browse Open Source" },
  ctaGithub: { fa: "پروفایل گیت‌هاب", en: "GitHub Profile" },
  ctaScan: { fa: "اسکن مخازن", en: "Scan Repos" },
  quickLogs: { fa: "ترمینال CLI", en: "CLI Drawer (~)" }
};

export const REPO_CATEGORIES = [
  { id: "all", label: { fa: "همه", en: "ALL" } },
  { id: "cli", label: { fa: "خط فرمان CLI", en: "CLI" } },
  { id: "security", label: { fa: "امنیت", en: "SECURITY" } },
  { id: "system", label: { fa: "سیستمی و ابزار", en: "SYSTEMS" } }
];

export const REPOS = [
  {
    id: "pingpow",
    name: "PingPow",
    initials: "PP",
    category: "system",
    kind: { fa: "اپ دسکتاپ ویندوز", en: "Windows Desktop App" },
    badge: { fa: "RUST + TAURI 2", en: "RUST + TAURI 2" },
    tagLine: { fa: "بنچمارک و تغییر امن DNS", en: "Local-First DNS Benchmark" },
    license: "MIT / Apache-2.0",
    year: "2026",
    color: "#FF7A1A",
    color2: "#FFE600",
    shape: "polygon(50% 0, 100% 38%, 82% 100%, 18% 100%, 0 38%)",
    stack: ["Rust", "Tauri 2", "React", "TypeScript", "Win32 NetIO"],
    summary: {
      fa: "ابزار متن‌باز و محلی برای تست واقعی سرعت و سلامت DNSها در ویندوز با Rust و Tauri 2. بررسی UDP/TCP/DoH/DoT، پایش Port-53، بکاپ اتمیک رجیستری و بازگردانی امن با کمترین دسترسی.",
      en: "Local-first open-source Windows utility built with Rust and Tauri 2 to measure real DNS latency over UDP, TCP, DoH, and DoT, audit Port-53 interception, and safely apply or roll back adapter settings with zero telemetry."
    },
    highlights: [
      { fa: "بدون هیچ تله‌متری و اتصال خودکار پنهان", en: "Zero telemetry & zero unprompted network traffic" },
      { fa: "معماری ایزوله UAC با ابزار کمکی مجزا و بکاپ رجیستری", en: "Isolated UAC elevation boundary with atomic HKLM backup" },
      { fa: "پشتیبانی کامل از ۵ زبان و چیدمان راست‌به‌چپ", en: "5-language i18n with mirrored RTL layout" }
    ],
    clone: "git clone https://github.com/mahdyarmonfared/PingPow.git",
    github: "https://github.com/mahdyarmonfared/PingPow",
    featured: true
  },
  {
    id: "jsonmorph",
    name: "JsonMorph",
    initials: "JM",
    category: "system",
    kind: { fa: "ابزار توسعه‌دهنده", en: "Developer Utility" },
    badge: { fa: "ZERO-DEPS", en: "ZERO-DEPS" },
    tagLine: { fa: "تبدیل به TS و مقایسه JSON", en: "JSON Diff & TS Generator" },
    license: "MIT",
    year: "2026",
    color: "#0A9BE0",
    color2: "#B6FF3B",
    shape: "circle(50%)",
    stack: ["Node.js", "Zero Dependencies", "CLI", "TypeScript AST", "Local Studio"],
    summary: {
      fa: "ابزار بدون وابستگی (Zero-Dependency) با Node.js خالص برای مقایسه ساختارهای تودرتوی JSON، فرمت‌دهی، فشرده‌سازی و تولید خودکار تایپ‌ها و اینترفیس‌های TypeScript.",
      en: "Zero-dependency Node.js CLI and local Web Studio for deep structural JSON diffing, beautification, minification, and idiomatic TypeScript interface generation using 100% native standard modules."
    },
    highlights: [
      { fa: "ساخته شده فقط با ماژول‌های استاندارد Node.js بدون پکیج خارجی", en: "Built with 100% native Node.js modules — zero dependencies" },
      { fa: "استخراج خودکار Interfaceهای TypeScript از داده‌های JSON", en: "Automatic strictly-typed TypeScript interface inference" },
      { fa: "دارای Web Studio محلی روی localhost با یک دستور", en: "Includes built-in local Web Studio on localhost:3020" }
    ],
    clone: "git clone https://github.com/mahdyarmonfared/json-morph.git",
    github: "https://github.com/mahdyarmonfared/json-morph",
    featured: true
  },
  {
    id: "holguard",
    name: "Hol-Guard",
    initials: "HG",
    category: "security",
    kind: { fa: "امنیت هوش مصنوعی", en: "AI Runtime Security" },
    badge: { fa: "AGENT GUARD", en: "AGENT GUARD" },
    tagLine: { fa: "آنتی‌ویروس عامل‌های AI", en: "AI Agent Antivirus" },
    license: "Open Source",
    year: "2026",
    color: "#8B3DFF",
    color2: "#00E5FF",
    shape: "polygon(0 0, 100% 20%, 70% 100%)",
    stack: ["Node.js", "AST Guard", "MCP Protection", "Runtime Sandbox"],
    summary: {
      fa: "آنتی‌ویروس و گارد امنیتی زمان اجرا (Runtime) برای ایجنت‌های خودمختار هوش مصنوعی؛ جلوگیری از اجرای ابزارهای مخرب، نشت کلیدهای محرمانه و حملات تزریق پرامپت.",
      en: "Open-source runtime antivirus for autonomous AI agents. Intercepts risky tool calls, unauthorized secret access, prompt injection payloads, and malicious MCP plugins in real time."
    },
    highlights: [
      { fa: "مسدودسازی آنی دسترسی‌های غیرمجاز در زمان اجرا", en: "Real-time runtime interception for risky tool executions" },
      { fa: "محافظت در برابر حملات تزریق پرامپت و نشت متغیرها", en: "Blocks prompt injection vectors and secret exfiltration" },
      { fa: "پایش سرورهای MCP، پلاگین‌ها و اسکیل‌های ایجنت", en: "Audits MCP servers, plugins, and agent skills" }
    ],
    clone: "git clone https://github.com/mahdyarmonfared/hol-guard.git",
    github: "https://github.com/mahdyarmonfared/hol-guard",
    docsUrl: "https://hol.org/guard",
    featured: true
  },
  {
    id: "quickshare-qr",
    name: "QuickShare-QR",
    initials: "QR",
    category: "cli",
    kind: { fa: "خط فرمان و شبکه", en: "CLI & Local Network" },
    badge: { fa: "LAN P2P", en: "LAN P2P" },
    tagLine: { fa: "انتقال محلی با QR ترمینال", en: "Terminal-to-Phone Wi-Fi" },
    license: "MIT",
    year: "2025",
    color: "#17A866",
    color2: "#FFE600",
    shape: "polygon(50% 0, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0 50%, 38% 38%)",
    stack: ["Node.js", "Terminal QR", "HTTP Stream", "Zero Config"],
    summary: {
      fa: "اشتراک‌گذاری فوری فایل بین کامپیوتر و موبایل در شبکه Wi-Fi محلی بدون اینترنت؛ ساخت کد QR مستقیم در ترمینال و استریم محلی با حفظ کامل حریم خصوصی.",
      en: "Instant, zero-config local Wi-Fi file sharing from terminal to phone. Renders an interactive QR code right in your terminal and streams files over LAN with zero cloud dependencies."
    },
    highlights: [
      { fa: "انتقال ۱۰۰٪ محلی روی وای‌فای بدون خروج داده به اینترنت", en: "100% peer-to-peer local network transfer without cloud servers" },
      { fa: "ساخت فوری QR داخل ترمینال و دانلود مستقیم با دوربین گوشی", en: "Instant terminal QR output scannable from any phone" },
      { fa: "استریم مستقیم HTTP مناسب فایل‌های حجیم", en: "Direct HTTP streaming with minimal memory overhead" }
    ],
    clone: "git clone https://github.com/mahdyarmonfared/quickshare-qr.git",
    github: "https://github.com/mahdyarmonfared/quickshare-qr",
    featured: true
  },
  {
    id: "cleandrop",
    name: "CleanDrop CLI",
    initials: "CD",
    category: "cli",
    kind: { fa: "اتوماسیون فایل", en: "File Automation CLI" },
    badge: { fa: "UNDO SAFE", en: "UNDO SAFE" },
    tagLine: { fa: "مرتب‌ساز امن دانلودها", en: "Dry-Run File Organizer" },
    license: "MIT",
    year: "2025",
    color: "#E5127A",
    color2: "#00E5FF",
    shape: "polygon(55% 0, 15% 55%, 45% 55%, 30% 100%, 85% 38%, 55% 38%, 75% 0)",
    stack: ["Node.js", "File System", "Dry-Run", "Undo History"],
    summary: {
      fa: "ابزار خط فرمان هوشمند برای دسته‌بندی خودکار پوشه دانلودها و دسکتاپ بر اساس نوع فایل؛ مجهز به حالت شبیه‌سازی (Dry-Run) و تاریخچه بازگشت (Undo) برای صفر شدن ریسک حذف.",
      en: "Smart and lightning-fast desktop & downloads auto-organizer CLI. Ships with simulated dry-run previews and multi-step undo history so no file is ever misplaced."
    },
    highlights: [
      { fa: "پیش‌نمایش کامل تغییرات قبل از اجرا (Dry-Run)", en: "Full dry-run simulation before touching files" },
      { fa: "بازگردانی چندمرحله‌ای تغییرات به حالت قبل (Undo)", en: "Multi-step reversible undo stack" },
      { fa: "مرتب‌سازی هزاران فایل در کسری از ثانیه", en: "Sorts thousands of files in milliseconds" }
    ],
    clone: "git clone https://github.com/mahdyarmonfared/cleandrop.git",
    github: "https://github.com/mahdyarmonfared/cleandrop",
    featured: false
  },
  {
    id: "secret-scrub",
    name: "Secret-Scrub",
    initials: "SS",
    category: "security",
    kind: { fa: "امنیت گیت", en: "DevSecOps Scanner" },
    badge: { fa: "< 35MS HOOK", en: "< 35MS HOOK" },
    tagLine: { fa: "اسکنر کلیدهای محرمانه گیت", en: "Entropy Secret Scanner" },
    license: "MIT",
    year: "2026",
    color: "#FF7A1A",
    color2: "#FF2E93",
    shape: "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)",
    stack: ["Git Hook", "Shannon Entropy", "Regex Rules", "Node.js"],
    summary: {
      fa: "اسکنر فوق‌سریع Pre-Commit با محاسبه آنتروپی شانون برای تشخیص توکن‌ها و کلیدهای API قبل از ثبت کامیت در گیت و جلوگیری از نشت اطلاعات حساس.",
      en: "Ultra-fast pre-commit secret scanner using Shannon entropy analysis and credential pattern matching to block AWS, Stripe, and private keys before git commits land."
    },
    highlights: [
      { fa: "تشخیص ریاضی رشته‌های تصادفی با آنتروپی شانون", en: "Mathematical Shannon entropy detection" },
      { fa: "اجرای آنی در کمتر از ۳۵ میلی‌ثانیه روی هوک گیت", en: "Executes in under 35ms on pre-commit" },
      { fa: "مسدودسازی پیشگیرانه پیش از push شدن کد", en: "Zero-leak safeguard before code ever leaves your machine" }
    ],
    clone: "git clone https://github.com/mahdyarmonfared/secret-scrub.git",
    github: "https://github.com/mahdyarmonfared/secret-scrub",
    featured: false
  },
  {
    id: "hashdup-cli",
    name: "HashDup CLI",
    initials: "HD",
    category: "cli",
    kind: { fa: "ابزار سیستمی", en: "Storage Utility CLI" },
    badge: { fa: "SHA-256", en: "SHA-256" },
    tagLine: { fa: "کشف فایل‌های تکراری و خالی", en: "Stream Duplicate Finder" },
    license: "MIT",
    year: "2025",
    color: "#0A9BE0",
    color2: "#FFE600",
    shape: "polygon(25% 0, 75% 0, 100% 50%, 75% 100%, 25% 100%, 0 50%)",
    stack: ["Node.js", "SHA-256 Stream", "Zero-Byte Check", "Low RAM"],
    summary: {
      fa: "جستجوگر کم‌مصرف و سریع فایل‌های تکراری و فایل‌های خالی (Zero-Byte) در مسیرهای حجیم با هشینگ جریانی قطعه‌به‌قطعه SHA-256 بدون پر شدن حافظه رم.",
      en: "Memory-efficient duplicate and zero-byte file finder powered by chunked SHA-256 stream hashing to inspect deep directory trees with flat RAM usage."
    },
    highlights: [
      { fa: "پردازش جریانی فایل‌ها بدون مصرف بالای RAM", en: "Chunked stream I/O with flat memory footprint" },
      { fa: "تطبیق دقیق بایت‌به‌بایت از طریق SHA-256", en: "Cryptographic SHA-256 exact match verification" },
      { fa: "گزارش‌دهی امن و بدون حذف خودکار ناخواسته", en: "Non-destructive inspection before cleanup" }
    ],
    clone: "git clone https://github.com/mahdyarmonfared/hashdup-cli.git",
    github: "https://github.com/mahdyarmonfared/hashdup-cli",
    featured: false
  }
];

export const ABOUT_COPY = {
  title: { fa: "درباره من", en: "ABOUT" },
  lead: {
    fa: "مهدیار منفرد — توسعه‌دهنده متن‌باز و سازنده پروداکت و وب‌سایت.",
    en: "Mahdyar Monfared — Open-Source Developer & Product/Web Builder."
  },
  bio: {
    fa: "در دنیای متن‌باز روی ساخت اپلیکیشن‌های ویندوز، اپ‌ها و وب‌سایت‌های جدید، ابزارهای خط فرمان (CLI) و سیستم‌های امنیت زمان اجرا تمرکز دارم تا با ایده‌های تازه و رابط کاربری (UI) متفاوت ابزارهایی بسازم که کار را راحت‌تر کنند. علاوه بر پروژه‌های اوپن‌سورس، روی پروداکت‌ها و وب‌سایت‌های واقعی (Production) هم کار می‌کنم.",
    en: "In open source, I ship Windows desktop apps, web apps, websites, CLI tools, and runtime security guards — focused on fresh UIs, bold ideas, and zero-telemetry tools that make work easier. Beyond open source, I also build real-world production products and websites."
  },
  facts: [
    {
      k: { fa: "نقش", en: "ROLE" },
      v: { fa: "توسعه‌دهنده متن‌باز و وب/محصول", en: "Open-Source & Product/Web Builder" }
    },
    {
      k: { fa: "حوزه متن‌باز", en: "OPEN SOURCE" },
      v: { fa: "اپ ویندوز، اپ، وب‌سایت، CLI و امنیت", en: "Windows & Web Apps, Websites, CLI & Security" }
    },
    {
      k: { fa: "محصول و مجوز", en: "PRODUCTION & OSS" },
      v: { fa: "پروداکت و وب‌سایت واقعی · MIT / Apache-2.0", en: "Real-World Products & Web · MIT / Apache-2.0" }
    },
    {
      k: { fa: "گیت‌هاب", en: "GITHUB" },
      v: { fa: "@mahdyarmonfared", en: "@mahdyarmonfared" }
    }
  ],
  contactTitle: { fa: "ارتباط مستقیم", en: "DIRECT LINKS" }
};

export const SETTINGS_COPY = {
  title: { fa: "تنظیمات رابط", en: "CONFIG" },
  lang: { fa: "زبان", en: "Language" },
  railPos: { fa: "جای منو", en: "Rail Position" },
  railLabels: { fa: "متن زیر آیکون", en: "Icon Labels" },
  sfx: { fa: "صدا و افکت", en: "Sound FX" },
  motion: { fa: "جلوه و گلیچ", en: "Motion & Glitch" },
  fxPlayground: { fa: "آزمایش گلیچ‌های سیستم", en: "Glitch FX Test Bench" },
  options: {
    left: { fa: "چپ", en: "Left" },
    right: { fa: "راست", en: "Right" },
    bottom: { fa: "پایین", en: "Bottom" },
    on: { fa: "روشن", en: "On" },
    off: { fa: "خاموش", en: "Off" },
    show: { fa: "باشه", en: "Show" },
    hide: { fa: "نباشه", en: "Hide" },
    full: { fa: "کامل", en: "Full" },
    reduced: { fa: "کاهش حرکت", en: "Reduced" }
  }
};
