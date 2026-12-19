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
    const on = () => setScrolled(window.scrollY > 30);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <div className={`nav-shell${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}>
      <nav aria-label="Primary" className="nav-bar">
        <Link to="/" aria-label="Psyren home"><Logo /></Link>
        <ul className="nav-links">
          {NAV.slice(1).map((item) => {
            const [route, fragment] = item.to.split("#");
            const active = path === (route || "/") && (fragment ? anchor === fragment : true);
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className="nav-link"
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <Link to="/#download" className="nav-cta">
          <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor" aria-hidden="true"><path d="M10 2a1 1 0 0 1 1 1v9.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4a1 1 0 1 1 1.414-1.414L9 12.586V3a1 1 0 0 1 1-1Z" /><path d="M4 16a1 1 0 0 1 1 1v1h10v-1a1 1 0 1 1 2 0v1.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 18.5V17a1 1 0 0 1 1-1Z" /></svg>
          Get Psyren
        </Link>
        <button type="button" className="nav-mobile-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div id="mobile-navigation" className="nav-mobile-panel">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} onClick={() => setOpen(false)} className="nav-mobile-link">
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="md:col-span-4 footer-brand">
          <Logo />
          <p className="footer-brand-text">The offline-first Android document reader, study workspace and AI note studio. Your files never leave your device.</p>
          <div className="mt-5"><PlayButton size="md" /></div>
        </div>
        <div className="md:col-span-2">
          <h3 className="footer-heading">Product</h3>
          <ul className="footer-links">
            {NAV.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h3 className="footer-heading">Legal & Policies</h3>
          <ul className="footer-links">
            {LEGAL.map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h3 className="footer-heading">Official Support</h3>
          <ul className="footer-links">
            <li><Mail email={SITE.supportEmail} /></li>
            <li><Mail email={SITE.legalEmail} /></li>
            <li className="pt-2 text-xs" style={{ color: "rgba(248,242,232,0.18)" }}>v{SITE.version} · {SITE.minAndroid}</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <p>© {new Date().getFullYear()} Psyren. All rights reserved. Android is a trademark of Google LLC.</p>
          <p>No trackers. No ads SDKs. No analytics on this website.</p>
        </div>
        <div aria-hidden className="footer-watermark select-none pointer-events-none">
          <CatMark className="w-[14vw] h-[14vw]" />
          PSYREN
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
