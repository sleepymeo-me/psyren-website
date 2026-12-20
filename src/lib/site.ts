const pagesBase = import.meta.env.PROD
  ? new URL(import.meta.env.BASE_URL, "https://sleepymeo-me.github.io").toString().replace(/\/$/, "")
  : "https://psyrenapp.com";

export const SITE = {
  name: "Psyren",
  version: "15.0.0",
  minAndroid: "Android 8.0+ (API 26+)",
  // Set the real store URL here once the Play listing is live.
  playUrl: "",
  playLive: false,
  supportEmail: "support@psyrenapp.com",
  legalEmail: "legal@psyrenapp.com",
  domain: pagesBase,
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/#features", label: "Features" },
  { to: "/formats", label: "Formats" },
  { to: "/html-magic", label: "HTML Magic" },
  { to: "/releases", label: "What's New" },
  { to: "/faq", label: "FAQ" },
  { to: "/support", label: "Support" },
];

export const LEGAL = [
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/terms", label: "Terms of Service" },
  { to: "/data-safety", label: "Data Safety" },
  { to: "/attributions", label: "Open-Source & Content Notices" },
];

export const META: Record<string, { title: string; description: string }> = {
  "/": { title: "Psyren — Offline-First Document Reader, Study Workspace & AI Note Studio", description: "Read every document format, study with highlights & notes, paste AI chats into clean study notes and export exact 1-to-1 A4 PDFs — all offline on Android." },
  "/formats": { title: "Supported Formats — Psyren", description: "PDF, EPUB, MOBI, FB2, DjVu, CHM, RTF, DOCX, DOC, PPTX, XLSX, CSV, CBZ, CBR, Markdown, LaTeX, HTML, TXT and AI Chat notes." },
  "/releases": { title: "What's New in Psyren v15.0.0", description: "AI Chat Reader & Exact A4 PDF Studio, Paste & Read Instantly, 5-format document editor, smart download resolver and unified privacy settings." },
  "/faq": { title: "FAQ & Help Center — Psyren", description: "Answers about offline use, privacy, languages, math notation, A4 PDF export and managing local storage in Psyren." },
  "/support": { title: "Contact & Support — Psyren", description: "Reach the official Psyren support channel for bug reports, feature requests and policy inquiries." },
  "/privacy-policy": { title: "Privacy Policy — Psyren", description: "How Psyren handles your data: on-device processing, no data selling, optional network features and full user control." },
  "/privacy": { title: "Privacy Policy — Psyren", description: "How Psyren handles your data: on-device processing, no data selling, optional network features and full user control." },
  "/terms": { title: "Terms of Service — Psyren", description: "The terms that govern your use of the Psyren Android application." },
  "/data-safety": { title: "Data Safety & Permissions — Psyren", description: "Psyren's Google Play Data Safety summary and plain-English permission explanations." },
  "/attributions": { title: "Content & Open-Source Notices — Psyren", description: "Copyright notice, DMCA contact and acknowledgements for open-source fonts and libraries bundled with Psyren." },
  "/html-magic": { title: "HTML Magic — Learn Anything with Interactive HTML in Psyren", description: "Ready-made HTML templates from kindergarten to post-grad — animations, quizzes, voice narration, diagrams. Make any topic fun and easy in Psyren." },
};
