import { PageHero, Reveal, TiltCard, GhostButton } from "../components/ui";

const GROUPS = [
  {
    title: "Documents & Books", color: "from-violet-500 to-indigo-600", blurb: "Reflowable e-books and fixed-layout documents with TOC, bookmarks and highlights.",
    items: [["PDF", ".pdf", "Portable Document Format"], ["EPUB", ".epub", "Open e-book standard"], ["MOBI", ".mobi", "Mobipocket e-book"], ["FB2", ".fb2", "FictionBook XML"], ["DjVu", ".djvu", "Scanned documents"], ["CHM", ".chm", "Compiled HTML help"], ["RTF", ".rtf", "Rich Text Format"]],
  },
  {
    title: "Office & Spreadsheets", color: "from-blue-500 to-cyan-500", blurb: "Open Word, PowerPoint and Excel files without an office suite.",
    items: [["DOCX", ".docx", "Word document"], ["DOC", ".doc", "Legacy Word document"], ["PPTX", ".pptx", "PowerPoint slides"], ["XLSX", ".xlsx", "Excel workbook"], ["CSV", ".csv", "Comma-separated values"]],
  },
  {
    title: "Comics & Manga", color: "from-pink-500 to-rose-600", blurb: "Smooth page-by-page reading in portrait or landscape.",
    items: [["CBZ", ".cbz", "Comic book ZIP archive"], ["CBR", ".cbr", "Comic book RAR archive"]],
  },
  {
    title: "Markup, Code & Study Notes", color: "from-emerald-500 to-teal-500", blurb: "Read and edit in-app with live reload. Math and diagrams rendered natively.",
    items: [["Markdown", ".md", "GFM tables, code, Mermaid"], ["LaTeX", ".tex", "Math equations & documents"], ["HTML", ".html", "Web pages, offline"], ["Plain Text", ".txt", "Any UTF-8 text"], ["AI Chat Notes", ".aichat", "Psyren study-note format"]],
  },
];

export default function Formats() {
  return (
    <>
      <PageHero eyebrow="Supported formats directory" title="Every format. One reader." subtitle="Psyren opens 19+ document, book, office, comic and markup formats — completely offline. Files marked ✎ can also be edited inside the app." />
      <div className="max-w-6xl mx-auto px-6 space-y-16">
        {GROUPS.map((g, gi) => (
          <section key={g.title} aria-labelledby={`g-${gi}`}>
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
              <div>
                <div className={`h-1 w-14 rounded-full bg-gradient-to-r ${g.color} mb-4`} />
                <h2 id={`g-${gi}`} className="text-2xl md:text-3xl font-semibold text-white tracking-tight">{g.title}</h2>
                <p className="text-zinc-400 mt-2">{g.blurb}</p>
              </div>
              <span className="font-mono text-sm text-zinc-500">{g.items.length} formats</span>
            </Reveal>
            <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {g.items.map(([name, ext, desc], i) => {
                const editable = [".md", ".tex", ".html", ".txt", ".aichat"].includes(ext);
                return (
                  <Reveal as="li" key={ext} delay={i * 50}>
                    <TiltCard max={14}>
                      <div className="p-5 h-full">
                        <div className="flex items-start justify-between">
                          <span className={`grid place-items-center w-12 h-14 rounded-lg bg-gradient-to-br ${g.color} text-white text-[10px] font-bold font-mono shadow-lg relative`}>
                            {ext.replace(".", "").toUpperCase().slice(0, 4)}
                            <span className="absolute top-0 right-0 w-3 h-3 bg-white/30 rounded-bl-md" />
                          </span>
                          {editable && <span className="text-[10px] rounded-full bg-amber-400/15 text-amber-200 px-2 py-0.5 border border-amber-300/20" title="Editable in Psyren">✎ Edit</span>}
                        </div>
                        <h3 className="mt-4 text-white font-semibold">{name}</h3>
                        <p className="font-mono text-xs text-violet-300 mt-0.5">{ext}</p>
                        <p className="text-sm text-zinc-500 mt-2">{desc}</p>
                      </div>
                    </TiltCard>
                  </Reveal>
                );
              })}
            </ul>
          </section>
        ))}
        <Reveal className="text-center pt-6">
          <p className="text-zinc-400 mb-6">Downloaded a file that ends in <code className="font-mono text-violet-200">.bin</code>? Psyren's download manager detects the real type and repairs it automatically.</p>
          <GhostButton to="/releases">See v15.0.0 release notes</GhostButton>
        </Reveal>
      </div>
    </>
  );
}
