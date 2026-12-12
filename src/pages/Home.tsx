import { lazy, Suspense, useEffect, useState, type ReactElement } from "react";
import { Eyebrow, GhostButton, PlayButton, Reveal, TiltCard } from "../components/ui";
import { CatMark } from "../components/Logo";
import { Link } from "../lib/router";
import { SITE } from "../lib/site";

const Scene3D = lazy(() => import("../components/Scene3D"));

const MARQUEE = ["PDF", "EPUB", "MOBI", "FB2", "DjVu", "CHM", "RTF", "DOCX", "DOC", "PPTX", "XLSX", "CSV", "CBZ", "CBR", "Markdown", "LaTeX", "HTML", "TXT", ".aichat"];

const PILLARS = [
  { n: "01", title: "Universal Document Reader", body: "Smooth reading for PDF, EPUB, MOBI, CBZ/CBR comics, DOCX, PPTX, XLSX/CSV, RTF, CHM, DjVu, LaTeX, Markdown, HTML, plain text and AI Chat notes.", tags: ["PDF", "EPUB", "MOBI", "CBZ", "DjVu", "+14"], span: "md:col-span-2", accent: "from-violet-500/30" },
  { n: "02", title: "Paste & Read Instantly + AI Chat Studio", body: "Paste raw output from ChatGPT, Gemini, Claude or Perplexity and get clean notes — LaTeX math, GFM tables, styled text, online images, SVG charts and Mermaid flowcharts, with crisp Unicode & Bengali fonts.", tags: ["LaTeX", "GFM", "Mermaid", "SVG", "বাংলা"], span: "md:row-span-2", accent: "from-cyan-500/30" },
  { n: "03", title: "Exact WYSIWYG A4 PDF Export", body: "Turn formatted AI study notes into print-ready A4 PDFs that match the on-screen preview 1-to-1.", tags: ["210 × 297 mm", "1:1 preview"], span: "", accent: "from-pink-500/30" },
  { n: "04", title: "Built-In Document Editor", body: "Edit Markdown, Text, LaTeX, HTML and AI Chat files in-app: Bold, Italic, Underline, Strikethrough, font scaling, Undo/Redo, in-document search, color tags and instant live reload.", tags: [".md", ".txt", ".tex", ".html", ".aichat"], span: "", accent: "from-amber-500/30" },
  { n: "05", title: "Study & Accessibility Tools", body: "Highlights, annotations, split-notes, flashcards, Table of Contents, text-to-speech read-aloud, page translation and portrait/landscape reading modes.", tags: ["Highlights", "Flashcards", "TTS", "TOC"], span: "md:col-span-2", accent: "from-emerald-500/30" },
  { n: "06", title: "Smart Browser & Download Manager", body: "Privacy-focused browsing (HTTPS-only, privacy shield, desktop mode, pop-up control) plus a unified download manager with automatic file-type detection and .bin repair.", tags: ["HTTPS-only", "Shield", ".bin repair"], span: "", accent: "from-blue-500/30" },
];

function PillarIcon({ n }: { n: string }) {
  const p: Record<string, ReactElement> = {
    "01": <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />,
    "02": <path d="M8 4h8v3H8zM6 6H5v15h14V6h-1M9 12h6M9 16h4" />,
    "03": <path d="M7 3h7l4 4v14H7zM10 13l2 2 3-4M14 3v4h4" />,
    "04": <path d="M4 20h4L19 9l-4-4L4 16zM13 7l4 4" />,
    "05": <path d="M4 5h7a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-7v15M20 5v13h-7" />,
    "06": <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />,
  };
  return <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{p[n]}</svg>;
}



/* ------------- Hero ------------- */
function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { const t = setTimeout(() => setMounted(true), 50); return () => clearTimeout(t); }, []);
  return (
    <section className="relative min-h-[100svh] overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-violet-700/25 blur-[140px]" />
      <div className="absolute bottom-[-30%] right-[-10%] w-[55vw] h-[55vw] rounded-full bg-cyan-600/15 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 md:pt-28 grid lg:grid-cols-2 items-center min-h-[100svh] gap-6">
        <div className="relative z-10 pb-10 lg:pb-0">
          <Reveal><Eyebrow>New in v{SITE.version} — AI Chat Reader & Exact A4 PDF Studio</Eyebrow></Reveal>
          <Reveal delay={80}>
            <h1 id="hero-title" className="mt-7 text-5xl sm:text-6xl xl:text-7xl font-semibold tracking-[-0.035em] leading-[0.98] text-white">
              Read everything.<br />
              <span className="text-gradient">Study anywhere.</span><br />
              Stay offline.
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 text-lg text-zinc-400 max-w-xl leading-relaxed">
              Psyren is one lightweight Android app that opens every document format, lets you study with highlights and notes, turns pasted AI chats into clean formatted notes, and exports exact 1-to-1 A4 PDFs — all on your device.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <PlayButton />
              <GhostButton to="/#features">Explore features</GhostButton>
              <Link to="/formats" className="text-sm text-zinc-400 hover:text-white underline-offset-4 hover:underline px-2">Supported formats →</Link>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <dl className="mt-12 grid grid-cols-3 max-w-md gap-6">
              {[["19+", "File formats"], ["100%", "On-device"], ["0", "Trackers"]].map(([v, l]) => (
                <div key={l}><dt className="sr-only">{l}</dt><dd className="text-3xl font-semibold text-white tabular-nums">{v}</dd><p className="text-xs text-zinc-500 mt-1">{l}</p></div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative h-[520px] sm:h-[620px] lg:h-[760px] -mx-6 lg:mx-0" aria-hidden="true">
          <div className={`absolute inset-0 transition-opacity duration-1000 ${mounted ? "opacity-100" : "opacity-0"}`}>
            <Suspense fallback={<div className="absolute inset-0 grid place-items-center"><CatMark className="w-24 h-24 text-white/20 floaty" /></div>}>
              {mounted && <Scene3D />}
            </Suspense>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-zinc-600">
        Scroll
        <span className="w-px h-10 bg-gradient-to-b from-zinc-500 to-transparent" />
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section aria-label="Supported formats" className="relative py-10 border-y border-white/5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
      <div className="flex w-max marquee gap-4">
        {items.map((f, i) => (
          <span key={i} className="px-5 py-2.5 rounded-full glass text-sm font-mono text-zinc-300 whitespace-nowrap">{f}</span>
        ))}
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="relative max-w-7xl mx-auto px-6 py-28 scroll-mt-20" aria-labelledby="features-title">
      <Reveal className="max-w-3xl">
        <p className="text-sm font-mono text-violet-300">// core feature pillars · v{SITE.version}</p>
        <h2 id="features-title" className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight text-white">Six tools you'd normally install separately. <span className="text-zinc-500">One app.</span></h2>
      </Reveal>
      <div className="mt-14 grid md:grid-cols-3 auto-rows-[minmax(260px,auto)] gap-5">
        {PILLARS.map((p, i) => (
          <Reveal key={p.n} delay={i * 70} className={p.span}>
            <TiltCard>
              <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} to-transparent opacity-40`} />
              <div className="relative p-7 md:p-8 h-full flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="grid place-items-center w-12 h-12 rounded-2xl bg-white/10 text-white border border-white/10"><PillarIcon n={p.n} /></span>
                  <span className="font-mono text-xs text-zinc-500">{p.n}</span>
                </div>
                <h3 className="mt-6 text-xl md:text-2xl font-semibold text-white tracking-tight">{p.title}</h3>
                <p className="mt-3 text-zinc-400 leading-relaxed text-[15px]">{p.body}</p>
                <div className="mt-auto pt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-lg bg-black/30 border border-white/10 text-zinc-300">{t}</span>)}
                </div>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ------------- Interactive Paste & Read demo ------------- */
const RAW = `## Newton's Second Law
The **net force** equals mass × acceleration:

$$F = m \\cdot a$$

| Quantity | Unit |
|----------|------|
| Force    | N    |
| Mass     | kg   |

\`\`\`mermaid
graph LR; Force-->Acceleration
\`\`\``;

function PasteDemo() {
  const [rendered, setRendered] = useState(true);
  useEffect(() => { const t = setInterval(() => setRendered((r) => !r), 3800); return () => clearInterval(t); }, []);
  return (
    <section className="relative py-28 overflow-hidden" aria-labelledby="paste-title">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-violet-950/20 to-transparent" />
      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <Reveal>
          <p className="text-sm font-mono text-cyan-300">// paste & read instantly</p>
          <h2 id="paste-title" className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight text-white">From messy AI chat to <span className="text-gradient">beautiful study notes.</span></h2>
          <p className="mt-6 text-zinc-400 text-lg leading-relaxed">Copy an answer from ChatGPT, Gemini, Claude or Perplexity. Paste it into Psyren. Math, tables, charts and diagrams render instantly — then edit, annotate, and export to a pixel-exact A4 PDF.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["ChatGPT", "Gemini", "Claude", "Perplexity"].map((a) => <span key={a} className="px-3.5 py-1.5 rounded-full glass text-sm text-zinc-300">{a}</span>)}
          </div>
          <div className="mt-8 inline-flex rounded-xl glass p-1 text-sm" role="tablist">
            <button role="tab" aria-selected={!rendered} onClick={() => setRendered(false)} className={`px-4 py-2 rounded-lg transition ${!rendered ? "bg-white text-ink" : "text-zinc-400"}`}>Raw paste</button>
            <button role="tab" aria-selected={rendered} onClick={() => setRendered(true)} className={`px-4 py-2 rounded-lg transition ${rendered ? "bg-white text-ink" : "text-zinc-400"}`}>Psyren render</button>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div style={{ perspective: 1400 }} className="relative h-[460px]">
            <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)]" style={{ transformStyle: "preserve-3d", transform: `rotateY(${rendered ? 180 : 0}deg) rotateX(4deg)` }}>
              {/* raw */}
              <div className="absolute inset-0 rounded-3xl glass p-6 overflow-hidden" style={{ backfaceVisibility: "hidden" }}>
                <div className="flex gap-1.5 mb-4"><i className="w-3 h-3 rounded-full bg-red-400/70" /><i className="w-3 h-3 rounded-full bg-amber-400/70" /><i className="w-3 h-3 rounded-full bg-emerald-400/70" /></div>
                <pre className="font-mono text-[13px] leading-6 text-zinc-400 whitespace-pre-wrap">{RAW}</pre>
              </div>
              {/* rendered */}
              <div className="absolute inset-0 rounded-3xl bg-[#f8f7fc] text-zinc-800 p-7 shadow-[0_40px_120px_-30px_rgba(139,92,246,.6)]" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl font-bold text-zinc-900">Newton's Second Law</h3>
                  <span className="text-[10px] font-semibold uppercase tracking-wider bg-violet-600 text-white rounded-full px-2.5 py-1">A4 ready</span>
                </div>
                <div className="h-1 w-16 bg-violet-500 mt-2 rounded" />
                <p className="mt-4 text-[15px]">The <strong>net force</strong> equals mass × acceleration:</p>
                <div className="my-4 rounded-xl bg-violet-100 py-4 text-center font-serif italic text-2xl text-violet-900">F = m · a</div>
                <table className="w-full text-sm border border-violet-200 rounded overflow-hidden">
                  <thead className="bg-violet-200/70"><tr><th className="text-left px-3 py-1.5">Quantity</th><th className="text-left px-3 py-1.5">Unit</th></tr></thead>
                  <tbody><tr className="border-t border-violet-100"><td className="px-3 py-1.5">Force</td><td className="px-3 py-1.5">N</td></tr><tr className="border-t border-violet-100"><td className="px-3 py-1.5">Mass</td><td className="px-3 py-1.5">kg</td></tr></tbody>
                </table>
                <div className="mt-5 flex items-center gap-3 text-sm font-semibold">
                  <span className="rounded-lg bg-violet-600 text-white px-3 py-2">Force</span>
                  <span className="h-0.5 w-10 bg-zinc-400 relative after:absolute after:-right-1 after:-top-1 after:border-y-[5px] after:border-l-[7px] after:border-y-transparent after:border-l-zinc-400" />
                  <span className="rounded-lg bg-cyan-600 text-white px-3 py-2">Acceleration</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------- A4 stack + privacy ------------- */
function A4AndPrivacy() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-6" aria-label="A4 export and privacy">
      <Reveal>
        <div className="relative h-full rounded-3xl glass p-8 md:p-10 overflow-hidden min-h-[460px]">
          <p className="text-sm font-mono text-pink-300">// exact a4 pdf studio</p>
          <h3 className="mt-3 text-3xl font-semibold text-white tracking-tight">What you see is <em className="not-italic text-gradient">exactly</em> what prints.</h3>
          <p className="mt-4 text-zinc-400 max-w-md">Preview and PDF share one layout engine on a true 210 × 297 mm canvas — no reflow surprises, no clipped tables.</p>
          <div className="absolute right-6 bottom-[-40px] w-56 h-72" style={{ perspective: 900 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="absolute inset-0 rounded-lg bg-white shadow-2xl border border-zinc-200 p-4 transition-transform duration-700 hover:-translate-y-4"
                style={{ transform: `rotateX(28deg) rotateZ(-14deg) translateZ(${i * 26}px) translateY(${-i * 22}px)`, opacity: 0.55 + i * 0.22 }}>
                <div className="h-2.5 w-24 bg-zinc-800 rounded" /><div className="h-1 w-10 bg-violet-500 rounded mt-1.5" />
                {[...Array(6)].map((_, k) => <div key={k} className="h-1.5 bg-zinc-200 rounded mt-2.5" style={{ width: `${70 + ((k * 13) % 30)}%` }} />)}
                <div className="mt-3 h-10 rounded bg-violet-100" />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <div className="relative h-full rounded-3xl glass glow-border p-8 md:p-10 overflow-hidden min-h-[460px]">
          <p className="text-sm font-mono text-emerald-300">// offline-first by design</p>
          <h3 className="mt-3 text-3xl font-semibold text-white tracking-tight">Your documents stay on your phone. Period.</h3>
          <ul className="mt-8 space-y-4">
            {[
              ["No account required", "Open local files instantly — no sign-up, no login."],
              ["Zero data selling", "We never sell or share your data with third parties."],
              ["No intrusive tracking", "No ad SDKs and no behavioral analytics in the core reader."],
              ["Network only when you ask", "Browser, external images and downloads are user-initiated."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4">
                <span className="mt-0.5 grid place-items-center w-7 h-7 shrink-0 rounded-full bg-emerald-400/15 text-emerald-300">
                  <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor"><path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" /></svg>
                </span>
                <div><p className="text-white font-medium">{t}</p><p className="text-sm text-zinc-400">{d}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-4 text-sm">
            <Link to="/privacy-policy" className="text-emerald-300 hover:underline underline-offset-4">Privacy Policy →</Link>
            <Link to="/data-safety" className="text-zinc-400 hover:text-white">Data Safety →</Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function DownloadCTA() {
  return (
    <section id="download" className="max-w-7xl mx-auto px-6 pt-20 scroll-mt-24" aria-labelledby="dl-title">
      <Reveal>
        <div className="relative rounded-[2.5rem] overflow-hidden p-10 md:p-16 text-center border border-white/10 bg-gradient-to-br from-violet-700/40 via-ink-2 to-cyan-700/30">
          <div className="absolute inset-0 grid-bg opacity-60" />
          <div className="relative">
            <div className="mx-auto w-20 h-20 rounded-3xl bg-white text-ink grid place-items-center shadow-[0_0_80px_-10px_rgba(167,139,250,.9)] floaty">
              <CatMark className="w-12 h-12" strokeWidth={10} />
            </div>
            <h2 id="dl-title" className="mt-8 text-4xl md:text-6xl font-semibold tracking-tight text-white">Curl up with your documents.</h2>
            <p className="mt-5 text-lg text-zinc-300 max-w-xl mx-auto">Free to download. Lightweight. Works offline on {SITE.minAndroid}.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <PlayButton />
              <GhostButton to="/releases">See what's new in v{SITE.version}</GhostButton>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Features />
      <PasteDemo />
      <A4AndPrivacy />
      <DownloadCTA />
    </>
  );
}
