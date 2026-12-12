import { useState, type ReactNode } from "react";
import { PageHero, Reveal, Mail } from "../components/ui";
import { Link } from "../lib/router";
import { SITE } from "../lib/site";

const FAQS: { q: string; a: ReactNode }[] = [
  { q: "Does Psyren work completely offline?", a: <>Yes. Reading, highlighting, annotating, editing, flashcards, text-to-speech (using your device's on-board engine) and A4 PDF export all work without an internet connection. You only need a connection when you choose to use the built-in browser, download files, load images from external URLs inside a note, or use optional online features such as page translation.</> },
  { q: "Are my documents or pasted AI notes uploaded to any server?", a: <>No. Your documents, bookmarks, highlights, annotations, drafts and pasted AI notes are processed and stored locally on your device. Psyren does not require an account and does not upload your files. See our <Link to="/privacy-policy">Privacy Policy</Link> and <Link to="/data-safety">Data Safety summary</Link>.</> },
  { q: "Which languages and math notations are supported?", a: <>Psyren renders full Unicode text with bundled fonts including Noto Sans and Hind Siliguri for crisp Bengali (বাংলা) support. Math is rendered from LaTeX notation — inline <code>$…$</code> and display <code>$$…$$</code> — alongside GFM tables, SVG charts and Mermaid flowcharts.</> },
  { q: "How does Exact A4 PDF export work?", a: <>The AI Chat Studio lays out your note on a true A4 page (210 × 297 mm). The preview you see on screen uses the same layout as the exporter, so the PDF matches the preview 1-to-1 — same page breaks, fonts, equations and tables. Tap <strong>Export → A4 PDF</strong> and choose where to save the file.</> },
  { q: "How do I manage storage or delete local app data?", a: <>Inside Psyren you can delete individual drafts, notes and downloads, and clear the cache from Settings. To remove everything, go to Android <strong>Settings → Apps → Psyren → Storage → Clear storage</strong>, or simply uninstall the app. Documents you saved to shared folders (e.g. Downloads) remain yours and can be deleted with any file manager.</> },
  { q: "Which Android versions are supported?", a: <>Psyren supports {SITE.minAndroid}.</> },
  { q: "Is Psyren free?", a: <>Psyren is free to download from Google Play. Any optional paid features, if offered, will be clearly described on the Play Store listing.</> },
];

function Item({ q, a, i }: { q: string; a: ReactNode; i: number }) {
  const [open, setOpen] = useState(i === 0);
  return (
    <Reveal delay={i * 40}>
      <div className={`glass rounded-2xl transition-colors ${open ? "bg-white/[0.05]" : ""}`}>
        <h2>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={`faq-${i}`} className="w-full flex items-center justify-between gap-6 text-left px-6 py-5">
            <span className="text-white font-medium text-lg">{q}</span>
            <span className={`grid place-items-center w-8 h-8 rounded-full border border-white/15 shrink-0 transition-transform duration-300 ${open ? "rotate-45 bg-white text-ink" : "text-white"}`}>+</span>
          </button>
        </h2>
        <div id={`faq-${i}`} className="grid transition-all duration-500" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
          <div className="overflow-hidden"><div className="px-6 pb-6 text-zinc-400 leading-relaxed prose-legal [&_p]:mb-0">{a}</div></div>
        </div>
      </div>
    </Reveal>
  );
}

export default function Faq() {
  return (
    <>
      <PageHero eyebrow="Help center" title="Frequently asked questions" subtitle="Quick answers about offline use, privacy, languages, A4 export and storage." />
      <div className="max-w-3xl mx-auto px-6 space-y-3">
        {FAQS.map((f, i) => <Item key={f.q} {...f} i={i} />)}
        <Reveal className="pt-10 text-center text-zinc-400">
          Still stuck? Email <Mail email={SITE.supportEmail} className="text-cyan-300 hover:underline" /> or visit <Link to="/support" className="text-white underline underline-offset-4">Support</Link>.
        </Reveal>
      </div>
    </>
  );
}
