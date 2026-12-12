import { PageHero, Reveal, PlayButton } from "../components/ui";
import { SITE } from "../lib/site";

const HIGHLIGHTS = [
  { tag: "NEW", color: "bg-violet-500", title: "AI Chat Reader & Exact A4 PDF Studio", points: ["Dedicated reader for AI Chat study notes (.aichat).", "True 210 × 297 mm A4 canvas — on-screen preview and exported PDF match 1-to-1.", "Print-ready output with preserved math, tables, images and diagrams."] },
  { tag: "UPGRADED", color: "bg-cyan-500", title: "Paste & Read Instantly", points: ["Paste raw output from ChatGPT, Gemini, Claude or Perplexity.", "Renders LaTeX math, GFM tables, bold/styled text, online images, SVG charts and Mermaid flowcharts.", "Crisp Unicode and Bengali font rendering."] },
  { tag: "NEW", color: "bg-amber-500", title: "Built-In 5-Format Document Editor", points: ["Edit Markdown, Text, LaTeX, HTML and AI Chat files in-app.", "Bold, Italic, Underline, Strikethrough, font scaling, Undo/Redo.", "In-document search, color tagging and instant live reload."] },
  { tag: "NEW", color: "bg-pink-500", title: "Smart Download File-Type Resolver", points: ["Automatic file-type detection for downloads.", "Repairs mislabeled .bin downloads into the correct document format.", "Unified download manager for every file you save."] },
  { tag: "IMPROVED", color: "bg-emerald-500", title: "Unified Browsing & Privacy Settings", points: ["HTTPS-only mode and privacy shield in one place.", "Desktop mode and pop-up control.", "Clearer, consolidated settings screen."] },
];

export default function Releases() {
  return (
    <>
      <PageHero eyebrow="Public changelog" title={<>Psyren v{SITE.version}</>} subtitle="Our biggest release yet — the AI Chat Reader, an exact A4 PDF studio, a built-in editor, and a smarter, more private browser." />
      <div className="max-w-4xl mx-auto px-6">
        <Reveal className="flex flex-wrap items-center gap-3 mb-12 text-sm">
          <span className="rounded-full bg-white text-ink font-semibold px-3 py-1">v{SITE.version}</span>
          <span className="text-zinc-500">Latest stable</span>
          <span className="text-zinc-700">•</span>
          <span className="text-zinc-500">{SITE.minAndroid}</span>
        </Reveal>
        <ol className="relative border-l border-white/10 ml-3 space-y-10">
          {HIGHLIGHTS.map((h, i) => (
            <Reveal as="li" key={h.title} delay={i * 60} className="pl-10 relative">
              <span className={`absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full ${h.color} ring-4 ring-ink shadow-[0_0_20px] shadow-current`} />
              <div className="glass rounded-3xl p-7 hover:bg-white/[0.05] transition-colors">
                <span className={`text-[10px] font-bold tracking-widest text-white ${h.color} rounded-full px-2.5 py-1`}>{h.tag}</span>
                <h2 className="mt-4 text-2xl font-semibold text-white tracking-tight">{h.title}</h2>
                <ul className="mt-4 space-y-2">
                  {h.points.map((p) => <li key={p} className="flex gap-3 text-zinc-400"><span className="text-violet-400 mt-1.5 w-1.5 h-1.5 rounded-full bg-current shrink-0" />{p}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-16 text-center"><PlayButton /></Reveal>
      </div>
    </>
  );
}
