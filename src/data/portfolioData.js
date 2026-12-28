export const PROFILE = {
  name: "Md Abdur Rahman Saifullah",
  brandName: "Saifullah",
  handle: "Saifullahx190",
  siteUrl: "https://saifullahx190.github.io",
  siteDomain: "saifullahx190.github.io",
  email: "info.saifullahs@gmail.com",
  roleTitle: "Android & Web Developer",
  roleLine1: "Android & Web",
  roleLine2: "Developer",
  statusBadge: "Available for Collaborations",
  typingWords: [
    "CST Engineering Student",
    "Kotlin & Jetpack Compose Dev",
    "React & Node.js Builder",
  ],
  heroDescription:
    "Building high-craft Android apps and resilient full-stack web platforms focused on real-world utility, offline reliability, and clean UX.",
  heroTechChips: ["Kotlin", "Jetpack Compose", "React", "Node.js", "Firebase"],
  aboutTagline: "Crafting resilient Android & web experiences",
  aboutBio:
    "I'm Md Abdur Rahman Saifullah, a 6th-semester Diploma in Engineering student in Computer Science and Technology (CST) from Bangladesh. I build native Android applications using Kotlin and Jetpack Compose alongside full-stack web platforms with React, Node.js, and Firebase — focusing on real-world utility, performance, and thoughtful user experiences.",
  quote:
    "Build tools that solve real everyday problems — fast, resilient, and crafted with care.",
  avatar: "/profile.webp",
  // Drop your resume PDF in public/resume.pdf and set cvUrl to "/resume.pdf"
  cvUrl: "",
  experienceStartDate: "2023-06-01",
  githubUrl: "https://github.com/Saifullahx190",
};

export const PROJECTS = [
  {
    id: 1,
    Title: "Polytechnic Strangers",
    Description:
      "Live full-stack BTEB student platform and real-time community hub serving Bangladesh polytechnic students with hardened PDF result parsing, GPA/CGPA calculators, and E2E-encrypted study rooms.",
    Img: "/projects/polytechnic-strangers.svg",
    Link: "https://polytechnicstrangers.bd",
    Github: "https://github.com/Saifullahx190/Polytechnic-Strangers",
    TechStack: ["React", "TypeScript", "Node.js", "Tailwind", "WebRTC", "Nginx"],
    Features: [
      "Hardened BTEB PDF result parser supporting multiline CGPA breakdowns, Bangla digits, and bulk admin indexing",
      "Official 50 Govt Polytechnic codes, Probidhan-2022 & 2016 GPA calculator, and custom .ics exam routine builder",
      "E2E-encrypted community rooms (ECDH P-256 + AES-256-GCM), WebRTC DataChannels, and 0ms IndexedDB offline cache",
      "150+ SEO pages with SSR fallback HTML, JSON-LD schema, and VPS + Cloudflare production deployment",
    ],
  },
  {
    id: 2,
    Title: "Lost Modesty",
    Description:
      "Native Android reading and habit-sanctuary app built with Kotlin & Jetpack Compose, featuring a 365-day habit heatmap, OLED circadian themes, and encrypted daily recovery tools.",
    Img: "/projects/lost-modesty.svg",
    Link: "https://lostmodesty.org",
    Github: "https://github.com/Saifullahx190/Lost-Modesty",
    TechStack: ["Kotlin", "Jetpack Compose", "Room", "Firebase", "GitHub Actions"],
    Features: [
      "365-Day Haya Habit Heatmap, reading insights, and Spiritual Reading Pomodoro timer with procedural chimes",
      "Editorial footnote & reference parser for Bengali books with Sakinah Voice TTS and one-handed thumb-zone controls",
      "Adaptive circadian & OLED True-Black night mode, Home-Screen Sanctuary widget, and encrypted daily habit tracker",
      "Automated signed release AAB build pipeline via GitHub Actions with Firestore Super Admin content studio",
    ],
  },
  {
    id: 3,
    Title: "My Teletalk Redesign",
    Description:
      "Modern native Android self-care companion built with Kotlin & Jetpack Compose, engineered for offline resilience, Bengali typography, and zero-signal USSD/SMS fallback.",
    Img: "/projects/my-teletalk.svg",
    Link: "",
    Github: "Private",
    TechStack: ["Kotlin", "Jetpack Compose", "Firebase", "Material 3"],
    Features: [
      "30-day Account Digital Twin time-scrubber and offline Bengali/Banglish smart command search",
      "Zero-Signal Fallback Bridge (*111# / *152# USSD & 16222 SMS) plus Offline Exam-Day Survival Vault",
      "SHA-256 signed teletalk:// deep links, offline Family Recharge QR pass, and dual-slot state checkpointing",
      "4x2 home widget, Teletalk PPU Lock Quick Settings tile, and dynamic launcher shortcuts",
    ],
  },
  {
    id: 4,
    Title: "Titil Dot Net — ISP Field & HR",
    Description:
      "Production Android ISP operations, field engineering, and HR platform built for TITIL.NET (Madhabpur) with a 4-room Wi-Fi blueprint mapper, sub-dealer reseller wallet, TJ box tracking, and Push-to-Talk (PTT).",
    Img: "/projects/titil-dot-net.svg",
    Link: "",
    Github: "Private",
    TechStack: ["Kotlin", "Jetpack Compose", "Firebase", "Firestore", "Firebase AI", "App Check"],
    Features: [
      "4-room interactive Wi-Fi blueprint mapper with Brushed Titanium NetPulse UI & Madhabpur TITIL.NET branding",
      "Sub-dealer reseller wallet engine and TJ box fiber distribution management",
      "Firebase AI Logic and Firebase App Check integration with tested Firestore security rules",
      "Field technician Push-to-Talk (PTT) trigger workflow and ISP HR operations management",
    ],
  },
];

// Add your certificate images inside public/certificates/ and list them here:
// Example: { id: 1, Img: "/certificates/my-cert.jpg" }
export const CERTIFICATES = [];

export const TECH_STACKS = [
  { icon: "/kotlin.svg", language: "Kotlin" },
  { icon: "/compose.svg", language: "Jetpack Compose" },
  { icon: "/android.svg", language: "Android" },
  { icon: "/reactjs.svg", language: "ReactJS" },
  { icon: "/nodejs.svg", language: "Node JS" },
  { icon: "/firebase.svg", language: "Firebase" },
  { icon: "/tailwind.svg", language: "Tailwind CSS" },
  { icon: "/javascript.svg", language: "JavaScript" },
  { icon: "/typescript.svg", language: "TypeScript" },
  { icon: "/vite.svg", language: "Vite" },
  { icon: "/html.svg", language: "HTML" },
  { icon: "/css.svg", language: "CSS" },
];

export const DEFAULT_PINNED_COMMENT = {
  id: "pinned-welcome",
  user_name: "Md Abdur Rahman Saifullah",
  content:
    "Welcome to my portfolio! Feel free to explore my Android & web projects or drop a message below.",
  profile_image: "/profile.webp",
  is_pinned: true,
  created_at: "2026-12-28T00:00:00.000Z",
};
