import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { SITE } from "../lib/site";
import { Link } from "../lib/router";

/* Reveal-on-scroll wrapper */
export function Reveal({ children, className = "", delay = 0, as: Tag = "div", style }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" | "li" | "article"; style?: React.CSSProperties }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("in");
      return;
    }

    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.add("in");
        io.disconnect();
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref as never} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>{children}</Tag>;
}

/* 3D tilt card following the cursor */
export function TiltCard({ children, className = "", max = 10 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState({ rx: 0, ry: 0, mx: 50, my: 50, on: false });
  const move = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    setS({ rx: (0.5 - y) * max, ry: (x - 0.5) * max, mx: x * 100, my: y * 100, on: true });
  };
  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <div
        ref={ref}
        onMouseMove={move}
        onMouseLeave={() => setS({ rx: 0, ry: 0, mx: 50, my: 50, on: false })}
        className={`relative h-full rounded-3xl glass overflow-hidden transition-transform duration-300 ease-out will-change-transform ${className}`}
        style={{ transform: `rotateX(${s.rx}deg) rotateY(${s.ry}deg) translateZ(0)`, transformStyle: "preserve-3d" }}
      >
        <div className="pointer-events-none absolute inset-0 transition-opacity duration-300" style={{ opacity: s.on ? 1 : 0, background: `radial-gradient(500px circle at ${s.mx}% ${s.my}%, rgba(212,165,116,.1), transparent 42%)` }} />
        <div style={{ transform: "translateZ(30px)" }} className="relative h-full">{children}</div>
      </div>
    </div>
  );
}

/* Google Play CTA (with Coming Soon fallback) */
export function PlayButton({ size = "lg" }: { size?: "lg" | "md" }) {
  const pad = size === "lg" ? "px-6 py-3.5" : "px-5 py-2.5";
  const listingUrl = SITE.playLive && SITE.playUrl ? SITE.playUrl : null;
  const inner = (
    <>
      <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
        <path fill="#34d399" d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.6-.6-1.1V2.9c0-.5.2-.9.6-1.1Z" />
        <path fill="#60a5fa" d="m17.1 8.7-3.3 3.3-10.2-10.2c.3-.2.8-.2 1.2 0l12.3 6.9Z" />
        <path fill="#f87171" d="m17.1 15.3-12.3 6.9c-.4.2-.9.2-1.2 0L13.8 12l3.3 3.3Z" />
        <path fill="#fbbf24" d="M20.4 10.6c.8.4.8 2.4 0 2.8l-3.3 1.9-3.3-3.3 3.3-3.3 3.3 1.9Z" />
      </svg>
      <span className="text-left leading-tight">
        <span className="block text-[10px] uppercase tracking-[0.18em] text-zinc-500">{listingUrl ? "Get it on" : "Coming soon on"}</span>
        <span className="block font-semibold text-zinc-900">Google Play</span>
      </span>
    </>
  );
  const cls = `group inline-flex items-center gap-3 ${pad} rounded-2xl bg-white hover:bg-zinc-100 shadow-[0_10px_40px_-10px_rgba(212,165,116,.3)] transition-all hover:-translate-y-0.5`;
  return listingUrl
    ? <a href={listingUrl} target="_blank" rel="noopener noreferrer" className={cls} aria-label="Get Psyren on Google Play">{inner}</a>
    : <span className={cls} role="note" aria-label="Psyren is coming soon to Google Play">{inner}</span>;
}

export function GhostButton({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl glass text-paper font-medium hover:bg-white/10 transition-colors">
      {children}
      <svg viewBox="0 0 20 20" className="w-4 h-4" fill="currentColor"><path d="M7.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 1 1-1.4-1.4L11.6 10 7.3 5.7a1 1 0 0 1 0-1.4Z" /></svg>
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-medium" style={{ color: "#e8c9a8" }}>
      <span className="relative flex w-2 h-2"><span className="absolute inset-0 rounded-full" style={{ background: "#e8c9a8", animation: "pulse-ring 1.8s ease-out infinite" }} /><span className="relative w-2 h-2 rounded-full" style={{ background: "#e8c9a8" }} /></span>
      {children}
    </span>
  );
}

export function PageHero({ eyebrow, title, subtitle }: { eyebrow: string; title: ReactNode; subtitle?: ReactNode }) {
  return (
    <header className="relative pt-36 pb-16 md:pt-44 md:pb-20 overflow-hidden">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-[120px]" style={{ background: "radial-gradient(circle, rgba(212,165,116,0.1), transparent 60%)" }} />
      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <Reveal><Eyebrow>{eyebrow}</Eyebrow></Reveal>
        <Reveal delay={80}><h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight text-gradient leading-[1.05]">{title}</h1></Reveal>
        {subtitle && <Reveal delay={160}><p className="mt-6 text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "rgba(248,242,232,0.4)" }}>{subtitle}</p></Reveal>}
      </div>
    </header>
  );
}

export function Mail({ email, className = "" }: { email: string; className?: string }) {
  return <a href={`mailto:${email}`} className={className}>{email}</a>;
}
