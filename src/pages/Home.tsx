import { lazy, Suspense, useEffect, useRef, useState, type KeyboardEvent, type ReactElement } from "react";
import { GhostButton, Reveal } from "../components/ui";
import { CatMark } from "../components/Logo";
import { ProductShowcase } from "../components/ProductShowcase";
import { Link } from "../lib/router";
import { SITE } from "../lib/site";

const Scene3D = lazy(() => import("../components/Scene3D"));

const MARQUEE = ["PDF", "EPUB", "MOBI", "FB2", "DjVu", "CHM", "RTF", "DOCX", "DOC", "PPTX", "XLSX", "CSV", "CBZ", "CBR", "Markdown", "LaTeX", "HTML", "TXT", ".aichat"];

const PILLARS = [
  { n: "01", title: "Universal Document Reader", body: "Smooth reading for PDF, EPUB, MOBI, CBZ/CBR comics, DOCX, PPTX, XLSX/CSV, RTF, CHM, DjVu, LaTeX, Markdown, HTML, plain text and AI Chat notes.", tags: ["PDF", "EPUB", "MOBI", "CBZ", "DjVu", "+14"], span: "feature-wide", tone: "clay" },
  { n: "02", title: "Paste & Read Instantly", body: "Paste raw output from ChatGPT, Gemini, Claude or Perplexity and get clean notes — LaTeX math, GFM tables, styled text, online images, SVG charts and Mermaid flowcharts, with crisp Unicode & Bengali fonts.", tags: ["LaTeX", "GFM", "Mermaid", "বাংলা"], span: "feature-tall", tone: "sage", pull: "F = m · a" },
  { n: "03", title: "Exact WYSIWYG A4 PDF", body: "Turn formatted AI study notes into print-ready A4 PDFs that match the on-screen preview 1-to-1.", tags: ["210 × 297 mm", "1:1 preview"], span: "", tone: "sand" },
  { n: "04", title: "Built-In Document Editor", body: "Edit Markdown, Text, LaTeX, HTML and AI Chat files in-app: bold, italic, underline, font scaling, undo/redo, in-document search and instant live reload.", tags: [".md", ".tex", ".html", ".aichat"], span: "", tone: "plum" },
  { n: "05", title: "Study & Accessibility Tools", body: "Highlights, annotations, split-notes, flashcards, table of contents, text-to-speech read-aloud, page translation and portrait/landscape reading modes.", tags: ["Highlights", "Flashcards", "TTS", "TOC"], span: "feature-wide", tone: "sage" },
  { n: "06", title: "Smart Browser & Downloads", body: "Privacy-focused browsing (HTTPS-only, privacy shield, desktop mode, pop-up control) plus a unified download manager with automatic file-type detection and .bin repair.", tags: ["HTTPS-only", "Shield", ".bin repair"], span: "", tone: "clay" },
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
  return <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{p[n]}</svg>;
}

/** Numbered editorial section marker, shared by the home page sections. */
function SectionMark({ index, label }: { index: string; label: string }) {
  return (
    <p className="section-mark">
      <span>{index}</span>
      <i aria-hidden="true" />
      {label}
    </p>
  );
}

/* ------------- 3D hero ------------- */
function HeroVisual() {
  return (
    <div className="hero-stage" role="img" aria-label="A slowly rotating three-dimensional Psyren phone surrounded by floating document covers">
      <div className="hero-stage-halo" />
      <div className="hero-stage-orbit hero-stage-orbit--outer" />
      <div className="hero-stage-orbit hero-stage-orbit--inner" />
      <Suspense fallback={<ProductShowcase />}>
        <Scene3D />
      </Suspense>
      <span className="hero-stage-index">01 <i /> YOUR LIBRARY</span>
      <div className="hero-stage-note hero-stage-note--formats"><span>19+</span><i>formats, one reader</i></div>
      <div className="hero-stage-note hero-stage-note--offline"><span className="hero-stage-led" /> DESIGNED TO WORK OFFLINE</div>
      <span className="hero-stage-coordinate">26° 43′ N &nbsp;/&nbsp; LOCAL BY DESIGN</span>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero relative overflow-hidden" aria-labelledby="hero-title">
      <div className="absolute inset-0 grid-bg" />
      <div className="hero-ambient" />

      <div className="hero-inner relative mx-auto grid max-w-7xl items-center px-6">
        <div className="hero-copy relative z-10">
          <Reveal>
            <p className="hero-kicker"><span className="hero-kicker-mark"><CatMark /></span> A READER FOR EVERY KIND OF THINKING</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 id="hero-title" className="hero-title">
              Read anything.<br />
              <span>Keep the good <em>bits.</em></span>
            </h1>
          </Reveal>
          <Reveal delay={180}>
            <p className="hero-description">
              Books, papers, notes and AI chats — together in one considered reading space. Psyren opens 19+ formats and keeps your library on your device, ready when you are.
            </p>
          </Reveal>
          <Reveal delay={260}>
            <div className="hero-actions">
              <Link to="/#features" className="hero-primary-action">Take a look around <span aria-hidden="true">↘</span></Link>
              <Link to="/formats" className="hero-secondary-action">Browse formats <span aria-hidden="true">→</span></Link>
            </div>
          </Reveal>
          <Reveal delay={340}>
            <div className="hero-proofline">
              <span>ANDROID 8+</span><i />
              <span>19+ FORMATS</span><i />
              <span>OFFLINE FIRST</span>
            </div>
          </Reveal>
        </div>

        <div className="hero-visual-wrap">
          <HeroVisual />
        </div>

        <div className="hero-bottomline">
          <span>DOCUMENTS, WITHOUT THE DISTRACTION.</span>
          <span>SCROLL TO EXPLORE&nbsp; ↓</span>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section aria-label="Supported formats" className="marquee-band relative overflow-hidden">
      <p className="sr-only">Supported formats: {MARQUEE.join(", ")}</p>
      <div aria-hidden="true" className="marquee flex w-max items-center gap-9">
        {items.map((format, i) => (
          <span key={`${format}-${i}`} className="marquee-item">
            <i aria-hidden="true">✳</i>
            {format}
          </span>
        ))}
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="features" className="features relative mx-auto max-w-7xl scroll-mt-20 px-6 py-28" aria-labelledby="features-title">
      <Reveal className="features-intro">
        <div>
          <SectionMark index="01" label="THE WORKSPACE" />
          <h2 id="features-title" className="features-title">Read, mark,<br /><em>make something of it.</em></h2>
        </div>
        <p className="features-lede">
          Psyren is not a file browser with a reader bolted on. It is one quiet place for the reading you do for work, for study and for the pleasure of it — with the tools you actually reach for, kept close.
        </p>
      </Reveal>

      <div className="features-grid mt-16">
        {PILLARS.map((p, i) => (
          <Reveal key={p.n} delay={i * 60} className={p.span}>
            <article className={`feature-card feature-card--${p.tone}`}>
              <div className="feature-topline">
                <span className="feature-icon"><PillarIcon n={p.n} /></span>
                <span className="feature-index">{p.n}</span>
              </div>
              <h3 className="feature-title">{p.title}</h3>
              <p className="feature-body">{p.body}</p>
              {p.pull && (
                <p className="feature-pull" aria-hidden="true">
                  <span>{p.pull}</span>
                  <i>rendered from a pasted equation</i>
                </p>
              )}
              <div className="feature-tags">
                {p.tags.map((t) => <span key={t}>{t}</span>)}
              </div>
            </article>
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
  const [rendered, setRendered] = useState(false);
  const [paused, setPaused] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Auto-play raw → rendered → raw so the transformation is visible without
  // clicking. It stops while the section is off-screen, while the pointer is
  // over the panel, and when the visitor has asked for reduced motion.
  useEffect(() => {
    const element = panelRef.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.35,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setRendered((value) => !value), 3600);
    return () => window.clearInterval(timer);
  }, [inView, paused]);

  // Hovering only suspends the demo; it resumes shortly after the pointer
  // leaves, so the section is never left permanently showing one state.
  const resumeTimer = useRef<number | undefined>(undefined);
  const suspend = () => {
    window.clearTimeout(resumeTimer.current);
    setPaused(true);
  };
  const resumeSoon = () => {
    window.clearTimeout(resumeTimer.current);
    resumeTimer.current = window.setTimeout(() => setPaused(false), 2600);
  };
  useEffect(() => () => window.clearTimeout(resumeTimer.current), []);

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, current: boolean) => {
    let next: boolean;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") next = !current;
    else if (event.key === "Home") next = false;
    else if (event.key === "End") next = true;
    else return;

    event.preventDefault();
    suspend();
    resumeSoon();
    setRendered(next);
    document.getElementById(next ? "rendered-tab" : "raw-tab")?.focus();
  };
  return (
    <section className="paste-section relative overflow-hidden py-28" aria-labelledby="paste-title">
      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal>
          <SectionMark index="02" label="PASTE & READ" />
          <h2 id="paste-title" className="mt-6 text-4xl font-semibold tracking-tight text-paper md:text-5xl">
            From messy AI chat to <em className="font-editorial font-normal italic text-clay-soft">beautiful study notes.</em>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-400">Copy an answer from ChatGPT, Gemini, Claude or Perplexity. Paste it into Psyren. Math, tables, charts and diagrams render instantly — then edit, annotate, and export to a pixel-exact A4 PDF.</p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["ChatGPT", "Gemini", "Claude", "Perplexity"].map((a) => <span key={a} className="rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-zinc-300">{a}</span>)}
          </div>
          <div className="mt-8 inline-flex rounded-xl border border-white/10 bg-black/30 p-1 text-sm" role="tablist" aria-label="Choose a note preview">
            <button id="raw-tab" role="tab" aria-controls="raw-panel" aria-selected={!rendered} tabIndex={!rendered ? 0 : -1} onClick={() => { suspend(); resumeSoon(); setRendered(false); }} onKeyDown={(event) => handleTabKey(event, false)} className={`rounded-lg px-4 py-2 transition ${!rendered ? "bg-paper text-ink" : "text-zinc-400"}`}>Raw paste</button>
            <button id="rendered-tab" role="tab" aria-controls="rendered-panel" aria-selected={rendered} tabIndex={rendered ? 0 : -1} onClick={() => { suspend(); resumeSoon(); setRendered(true); }} onKeyDown={(event) => handleTabKey(event, true)} className={`rounded-lg px-4 py-2 transition ${rendered ? "bg-paper text-ink" : "text-zinc-400"}`}>Psyren render</button>
          </div>
          <p className="paste-autoplay" aria-live="polite">
            <span className={paused ? "is-paused" : ""} aria-hidden="true" />
            {paused ? "Paused — pick a view or wait a moment" : "Switching automatically · hover to pause"}
          </p>
        </Reveal>

        <Reveal delay={120}>
          <div
            ref={panelRef}
            style={{ perspective: 1400 }}
            className="relative h-[460px]"
            onPointerEnter={suspend}
            onPointerLeave={resumeSoon}
          >
            <div className="paper-frame" />
            <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)]" style={{ transformStyle: "preserve-3d", transform: `rotateY(${rendered ? 180 : 0}deg) rotateX(4deg)` }}>
              {/* raw */}
              <div id="raw-panel" role="tabpanel" aria-labelledby="raw-tab" aria-hidden={rendered} className="absolute inset-0 overflow-hidden rounded-2xl border border-white/10 bg-[#141316] p-6" style={{ backfaceVisibility: "hidden" }}>
                <div className="mb-4 flex gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-clay/60" /><i className="h-2.5 w-2.5 rounded-full bg-sand/60" /><i className="h-2.5 w-2.5 rounded-full bg-sage/60" /></div>
                <pre className="whitespace-pre-wrap font-mono text-[13px] leading-6 text-zinc-400">{RAW}</pre>
              </div>
              {/* rendered */}
              <div id="rendered-panel" role="tabpanel" aria-labelledby="rendered-tab" aria-hidden={!rendered} className="absolute inset-0 rounded-2xl bg-[#f6f1e8] p-7 text-zinc-800 shadow-[0_40px_120px_-30px_rgba(88,62,45,.45)]" style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}>
                <div className="flex items-center justify-between">
                  <h3 className="font-editorial text-2xl font-normal text-[#211b16]">Newton's Second Law</h3>
                  <span className="rounded-full bg-clay px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#1d130e]">A4 ready</span>
                </div>
                <div className="mt-2 h-1 w-16 rounded bg-clay/70" />
                <p className="mt-4 text-[15px]">The <strong>net force</strong> equals mass × acceleration:</p>
                <div className="my-4 rounded-xl bg-paper py-4 text-center font-editorial text-2xl italic text-[#4a3127]">F = m · a</div>
                <table className="w-full overflow-hidden rounded border border-[#dcc9b4] text-sm">
                  <thead className="bg-[#e7d6c4]/70"><tr><th className="px-3 py-1.5 text-left">Quantity</th><th className="px-3 py-1.5 text-left">Unit</th></tr></thead>
                  <tbody><tr className="border-t border-[#ece0d2]"><td className="px-3 py-1.5">Force</td><td className="px-3 py-1.5">N</td></tr><tr className="border-t border-[#ece0d2]"><td className="px-3 py-1.5">Mass</td><td className="px-3 py-1.5">kg</td></tr></tbody>
                </table>
                <div className="mt-5 flex items-center gap-3 text-sm font-semibold">
                  <span className="rounded-lg bg-clay px-3 py-2 text-[#1d130e]">Force</span>
                  <span className="relative h-0.5 w-10 bg-zinc-400 after:absolute after:-right-1 after:-top-1 after:border-y-[5px] after:border-l-[7px] after:border-y-transparent after:border-l-zinc-400" />
                  <span className="rounded-lg bg-sage px-3 py-2 text-[#12201a]">Acceleration</span>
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
    <section className="mx-auto grid max-w-7xl gap-6 px-6 py-24 lg:grid-cols-2" aria-label="A4 export and privacy">
      <Reveal>
        <div className="editorial-panel relative h-full min-h-[460px] overflow-hidden">
          <SectionMark index="03" label="EXACT A4 OUTPUT" />
          <h3 className="mt-5 max-w-sm text-3xl font-semibold tracking-tight text-paper">What you see is <em className="font-editorial font-normal italic text-clay-soft">exactly</em> what prints.</h3>
          <p className="mt-4 max-w-md text-zinc-400">Preview and PDF share one layout engine on a true 210 × 297 mm canvas — no reflow surprises, no clipped tables.</p>
          <div className="absolute bottom-[-40px] right-6 h-72 w-56" style={{ perspective: 900 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} className="absolute inset-0 rounded-md border border-zinc-200 bg-[#f6f1e8] p-4 shadow-2xl transition-transform duration-700 hover:-translate-y-4"
                style={{ transform: `rotateX(28deg) rotateZ(-14deg) translateZ(${i * 26}px) translateY(${-i * 22}px)`, opacity: 0.55 + i * 0.22 }}>
                <div className="h-2.5 w-24 rounded bg-zinc-800" /><div className="mt-1.5 h-1 w-10 rounded bg-clay" />
                {[...Array(6)].map((_, k) => <div key={k} className="mt-2.5 h-1.5 rounded bg-zinc-200" style={{ width: `${70 + ((k * 13) % 30)}%` }} />)}
                <div className="mt-3 h-10 rounded bg-[#e7d6c4]" />
              </div>
            ))}
          </div>
        </div>
      </Reveal>
      <Reveal delay={100}>
        <div className="editorial-panel relative h-full min-h-[460px] overflow-hidden">
          <SectionMark index="04" label="OFFLINE BY DESIGN" />
          <h3 className="mt-5 max-w-md text-3xl font-semibold tracking-tight text-paper">Your documents stay on your phone. Period.</h3>
          <ul className="mt-8 space-y-4">
            {[
              ["No account required", "Open local files instantly — no sign-up, no login."],
              ["Zero data selling", "We never sell or share your data with third parties."],
              ["No intrusive tracking", "No ad SDKs and no behavioral analytics in the core reader."],
              ["Network only when you ask", "Browser, external images and downloads are user-initiated."],
            ].map(([t, d]) => (
              <li key={t} className="flex gap-4">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-sage/25 text-sage">
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" /></svg>
                </span>
                <div><p className="font-medium text-paper">{t}</p><p className="text-sm text-zinc-400">{d}</p></div>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex gap-4 text-sm">
            <Link to="/privacy-policy" className="text-sage hover:underline underline-offset-4">Privacy Policy →</Link>
            <Link to="/data-safety" className="text-zinc-400 hover:text-paper">Data Safety →</Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function DownloadCTA() {
  return (
    <section id="download" className="mx-auto max-w-7xl scroll-mt-24 px-6 pt-20" aria-labelledby="dl-title">
      <Reveal>
        <div className="download-panel relative overflow-hidden rounded-[2rem] border border-white/10 p-9 text-center md:p-16">
          <div className="absolute inset-0 grid-bg opacity-50" />
          <div className="relative">
            <div className="download-mark mx-auto grid h-16 w-16 place-items-center rounded-2xl text-[#171411]">
              <CatMark className="h-11 w-11" strokeWidth={10} />
            </div>
            <p className="download-overline mt-7">PSYREN FOR ANDROID</p>
            <h2 id="dl-title" className="mt-3 text-4xl font-semibold tracking-tight text-paper md:text-6xl">Make space for a better read.</h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-300 md:text-lg">
              Your books, papers and study notes, together in one place. Psyren is being prepared for Google Play; until then, explore the formats and tools it brings together.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/formats" className="hero-primary-action">Browse supported formats <span aria-hidden="true">→</span></Link>
              <GhostButton to="/releases">What's new in v{SITE.version}</GhostButton>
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
