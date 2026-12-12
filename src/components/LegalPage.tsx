import type { ReactNode } from "react";
import { PageHero, Reveal } from "./ui";
import { SITE } from "../lib/site";

export function LegalPage({ eyebrow, title, subtitle, toc, children }: {
  eyebrow: string; title: string; subtitle?: string; toc: { id: string; label: string }[]; children: ReactNode;
}) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[240px_1fr] gap-12">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28 glass rounded-2xl p-5">
            <p className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-3">On this page</p>
            <ol className="space-y-2 text-sm">
              {toc.map((t, i) => (
                <li key={t.id}><a href={`#${t.id}`} onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: "smooth" }); }} className="text-zinc-400 hover:text-white flex gap-2"><span className="text-zinc-600 tabular-nums">{String(i + 1).padStart(2, "0")}</span>{t.label}</a></li>
              ))}
            </ol>
          </nav>
        </aside>
        <Reveal>
          <article className="prose-legal glass rounded-3xl p-7 md:p-12">
            <div className="mb-8 flex flex-wrap gap-3 text-xs">
              <span className="rounded-full border border-clay/25 bg-clay/10 px-3 py-1 text-clay-soft">Psyren v{SITE.version}</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-zinc-400">For Android · {SITE.minAndroid}</span>
            </div>
            {children}
          </article>
        </Reveal>
      </div>
    </>
  );
}
