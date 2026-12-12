import { useEffect, useState, type ReactNode } from "react";
import { Link, useRouter } from "../lib/router";
import { LEGAL, NAV, SITE } from "../lib/site";
import { CatMark, Logo } from "./Logo";
import { Mail, PlayButton } from "./ui";

function Nav() {
  const { path, anchor } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 pt-4">
      <nav aria-label="Primary" className={`mx-auto max-w-6xl flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-500 ${scrolled || open ? "glass shadow-2xl shadow-black/40" : "border border-transparent"}`}>
        <Link to="/" aria-label="Psyren home"><Logo /></Link>
        <ul className="hidden md:flex items-center gap-1">
          {NAV.slice(1).map((item) => {
            const [route, fragment] = item.to.split("#");
            const active = path === (route || "/") && (fragment ? anchor === fragment : true);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-3.5 py-2 text-sm transition-colors ${active ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white"}`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="hidden md:block">
          <Link to="/#download" className="inline-flex items-center gap-2 rounded-xl bg-white text-ink text-sm font-semibold px-4 py-2 hover:bg-paper transition-colors">Get Psyren</Link>
        </div>
        <button type="button" className="md:hidden p-2 text-white" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div id="mobile-navigation" className="md:hidden mx-auto max-w-6xl mt-2 glass rounded-2xl p-3">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-zinc-200 hover:bg-white/5">
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="relative mt-24 border-t border-white/5">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-clay/40 to-transparent" />
      <div className="max-w-6xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-4 text-sm text-zinc-500 leading-relaxed max-w-xs">The offline-first Android document reader, study workspace and AI note studio. Your files never leave your device.</p>
          <div className="mt-6"><PlayButton size="md" /></div>
        </div>
        <div className="md:col-span-2">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-4">Product</h3>
          <ul className="space-y-2.5 text-sm">
            {NAV.map((n) => <li key={n.to}><Link to={n.to} className="text-zinc-400 hover:text-white">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-4">Legal & Policies</h3>
          <ul className="space-y-2.5 text-sm">
            {LEGAL.map((n) => <li key={n.to}><Link to={n.to} className="text-zinc-400 hover:text-white">{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 mb-4">Official Support</h3>
          <ul className="space-y-2.5 text-sm">
            <li><Mail email={SITE.supportEmail} className="text-zinc-400 hover:text-white" /></li>
            <li><Mail email={SITE.legalEmail} className="text-zinc-400 hover:text-white" /></li>
            <li className="text-zinc-600 pt-2">v{SITE.version} · {SITE.minAndroid}</li>
          </ul>
        </div>
      </div>
      <div className="relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 pb-8 flex flex-col md:flex-row gap-3 items-center justify-between text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} Psyren. All rights reserved. Android is a trademark of Google LLC.</p>
          <p>No trackers. No ads SDKs. No analytics on this website.</p>
        </div>
        <div aria-hidden className="select-none pointer-events-none flex items-end justify-center gap-6 text-[18vw] leading-none font-bold tracking-tighter text-white/[0.025] -mb-[4vw]">
          <CatMark className="w-[14vw] h-[14vw] text-white/[0.04]" />PSYREN
        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="noise min-h-screen flex flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded-lg">Skip to content</a>
      <Nav />
      <main id="main" tabIndex={-1} className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
