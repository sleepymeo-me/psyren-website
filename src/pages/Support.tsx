import { useState } from "react";
import { PageHero, Reveal, TiltCard, Mail } from "../components/ui";
import { SITE } from "../lib/site";

const CATS = [
  { id: "bug", label: "Bug Report", icon: "🐞", desc: "Something isn't working as expected.", template: "Device model:\nAndroid version:\nPsyren version: 15.0.0\nFile type (e.g. PDF, EPUB):\n\nSteps to reproduce:\n1.\n2.\n\nWhat happened:\nWhat you expected:" },
  { id: "feature", label: "Feature Request", icon: "✨", desc: "An idea that would make Psyren better.", template: "Feature idea:\n\nWhy it would help:\n\nHow you imagine it working:" },
  { id: "policy", label: "Policy / Compliance Inquiry", icon: "🛡️", desc: "Privacy, data safety, legal or copyright questions.", template: "Topic (privacy / data safety / terms / copyright):\n\nYour question:" },
];

export default function Support() {
  const [cat, setCat] = useState(CATS[0]);
  const [body, setBody] = useState(CATS[0].template);
  const mailto = `mailto:${SITE.supportEmail}?subject=${encodeURIComponent(`[Psyren ${cat.label}]`)}&body=${encodeURIComponent(body)}`;

  return (
    <>
      <PageHero eyebrow="Contact & support" title="We're here to help." subtitle="All official communication happens through our public support channel." />
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-4">
          {CATS.map((c, i) => (
            <Reveal key={c.id} delay={i * 60}>
              <button onClick={() => { setCat(c); setBody(c.template); }} className="w-full text-left h-full" aria-pressed={cat.id === c.id}>
                <TiltCard className={cat.id === c.id ? "ring-1 ring-violet-400/60" : ""}>
                  <div className="p-6">
                    <span className="text-3xl" aria-hidden>{c.icon}</span>
                    <h2 className="mt-4 text-white font-semibold text-lg">{c.label}</h2>
                    <p className="text-sm text-zinc-400 mt-1">{c.desc}</p>
                  </div>
                </TiltCard>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid lg:grid-cols-5 gap-6">
          <Reveal className="lg:col-span-3">
            <form className="glass rounded-3xl p-7" onSubmit={(e) => { e.preventDefault(); window.location.href = mailto; }}>
              <label htmlFor="msg" className="text-sm text-zinc-400">Compose your <span className="text-white">{cat.label}</span></label>
              <textarea id="msg" value={body} onChange={(e) => setBody(e.target.value)} rows={11} className="mt-3 w-full rounded-2xl bg-black/40 border border-white/10 p-4 font-mono text-sm text-zinc-200 focus:outline-none focus:ring-2 focus:ring-violet-500/60" />
              <div className="mt-4 flex flex-wrap items-center gap-4 justify-between">
                <p className="text-xs text-zinc-500">Opens your email app. Nothing is sent from this website.</p>
                <button type="submit" className="rounded-xl bg-white text-ink font-semibold px-5 py-3 hover:bg-violet-100 transition">Open in email →</button>
              </div>
            </form>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-2">
            <div className="glass rounded-3xl p-7 h-full">
              <h2 className="text-white font-semibold text-lg">Official channels</h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div><dt className="text-zinc-500">General support</dt><dd><Mail email={SITE.supportEmail} className="text-cyan-300 hover:underline" /></dd></div>
                <div><dt className="text-zinc-500">Copyright / DMCA</dt><dd><Mail email={SITE.legalEmail} className="text-cyan-300 hover:underline" /></dd></div>
                <div><dt className="text-zinc-500">Typical response</dt><dd className="text-zinc-300">Within a few business days</dd></div>
              </dl>
              <div className="mt-6 rounded-2xl bg-violet-500/10 border border-violet-400/20 p-4 text-sm text-violet-100 leading-relaxed">
                <strong className="block mb-1">Privacy notice</strong>
                No personal developer contact information is published. All official communication happens exclusively through the public support channel above. Please never send passwords or sensitive personal documents by email.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </>
  );
}
