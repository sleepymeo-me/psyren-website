import { useState } from "react";
import { PageHero, Reveal, GhostButton } from "../components/ui";
import { Link } from "../lib/router";

/* ── categories ── */
const CATEGORIES = [
  {
    id: "kids",
    emoji: "🧸",
    label: "ছোট বাচ্চাদের জন্য",
    labelEn: "For Little Kids (KG–5)",
    color: "#f4a261",
    blurb: "রং, কার্টুন অ্যানিমেশন আর মজার গল্পের মাধ্যমে ভয়ের বিষয়ও সহজে শেখো!",
    examples: [
      { title: "সৌরজগৎ", desc: "গ্রহগুলো ঘুরছে দেখো!", icon: "🪐" },
      { title: "জীবনচক্র", desc: "প্রজাপতি কীভাবে জন্মায়", icon: "🦋" },
      { title: "গণিতের গল্প", desc: "যোগ-বিয়োগ কার্টুনে", icon: "🔢" },
      { title: "ইংরেজি বর্ণমালা", desc: "A-Z গান ও অ্যানিমেশন", icon: "🔤" },
    ],
  },
  {
    id: "school",
    emoji: "📚",
    label: "স্কুল পর্যায় (6–10)",
    labelEn: "School Level",
    color: "#2a9d8f",
    blurb: "বিজ্ঞান, গণিত, ইতিহাস — ডায়াগ্রাম ও ইন্টারঅ্যাক্টিভ কুইজ দিয়ে মজা করে শেখো!",
    examples: [
      { title: "Photosynthesis", desc: "উদ্ভিদ কীভাবে খাবার বানায়", icon: "🌿" },
      { title: "বীজগণিত", desc: "X এর মান খোঁজো ইন্টারঅ্যাক্টিভলি", icon: "🧮" },
      { title: "মানচিত্র", desc: "বাংলাদেশের জেলা ঘুরে দেখো", icon: "🗺️" },
      { title: "রসায়ন ল্যাব", desc: "Virtual experiments", icon: "⚗️" },
    ],
  },
  {
    id: "college",
    emoji: "🎓",
    label: "কলেজ / এইচএসসি (11–12)",
    labelEn: "College / HSC",
    color: "#e76f51",
    blurb: "HSC Physics, Chemistry, Biology, Math — ভিজ্যুয়ালাইজেশন দিয়ে কঠিন কনসেপ্ট সহজ!",
    examples: [
      { title: "নিউটনের সূত্র", desc: "Force = ma animation", icon: "⚡" },
      { title: "জৈব রসায়ন", desc: "Organic reactions visualize", icon: "🧬" },
      { title: "Calculus", desc: "Derivative ও Integral", icon: "∫" },
      { title: "DNA Replication", desc: "Step by step animation", icon: "🧫" },
    ],
  },
  {
    id: "uni",
    emoji: "🏛️",
    label: "বিশ্ববিদ্যালয় ও পরবর্তী",
    labelEn: "University & Beyond",
    color: "#6d597a",
    blurb: "University level concepts — roadmaps, concept maps, research visualizations.",
    examples: [
      { title: "Quantum Mechanics", desc: "Wave function visualization", icon: "⚛️" },
      { title: "Machine Learning", desc: "Neural network animation", icon: "🤖" },
      { title: "Economics Models", desc: "Supply-demand interactively", icon: "📊" },
      { title: "Anatomy 3D", desc: "Human body layers", icon: "🫀" },
    ],
  },
];

/* ── feature cards ── */
const FEATURES = [
  {
    icon: "🎨",
    title: "সুন্দর ডায়াগ্রাম ও অ্যানিমেশন",
    desc: "SVG, CSS animation আর Canvas দিয়ে যেকোনো টপিককে জীবন্ত করে তোলো — গ্রহ ঘোরে, কোষ বিভাজিত হয়, সংকেত প্রবাহিত হয়।",
  },
  {
    icon: "🔊",
    title: "সাউন্ড ইফেক্ট ও ভয়েস",
    desc: "Web Audio API ও Speech Synthesis ব্যবহার করে HTML নোটে সাউন্ড, ন্যারেশন ও কুইজ ফিডব্যাক যোগ করো — পড়তে পড়তে শুনতেও পারবে!",
  },
  {
    icon: "🗺️",
    title: "টপিক রোডম্যাপ",
    desc: "একটা পুরো অধ্যায় বা কোর্সকে step-by-step রোডম্যাপে ভাঙো — কোথায় আছো, কতটুকু শেষ, পরের ধাপ কী — সব এক নজরে।",
  },
  {
    icon: "🎮",
    title: "ইন্টারঅ্যাক্টিভ কুইজ ও গেম",
    desc: "MCQ, drag-and-drop, fill-in-the-blank, matching — গেমের মতো করে শেখো, স্কোর ট্র্যাক করো, আবার চেষ্টা করো।",
  },
  {
    icon: "🌐",
    title: "অফলাইনে চলে",
    desc: "Psyren-এ একবার লোড হলে ইন্টারনেট ছাড়াই চলে — বাসে, ট্রেনে, গ্রামে, যেখানেই থাকো শেখা চালু রাখো।",
  },
  {
    icon: "📱",
    title: "ফোনে পারফেক্ট",
    desc: "Chrome, Firefox — যেকোনো মোবাইল ব্রাউজারে responsive ডিজাইন। টাচ-ফ্রেন্ডলি, pinch-to-zoom, portrait-landscape দুটোতেই।",
  },
];

/* ── code preview ── */
const SAMPLE_HTML = `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🪐 সৌরজগৎ</title>
  <style>
    body { background:#0a0a1a; color:#f0e6d3;
           font-family: 'Noto Sans Bengali', sans-serif;
           display:flex; justify-content:center;
           align-items:center; min-height:100vh;
           margin:0; overflow:hidden; }
    .solar-system { position:relative;
      width:320px; height:320px; }
    .sun { position:absolute; top:50%; left:50%;
      width:40px; height:40px; margin:-20px;
      background:radial-gradient(#ffd700,#ff8c00);
      border-radius:50%;
      box-shadow:0 0 40px #ff8c00;
      animation:pulse 2s ease-in-out infinite; }
    .orbit { position:absolute; top:50%; left:50%;
      border:1px solid rgba(255,255,255,0.1);
      border-radius:50%;
      transform:translate(-50%,-50%); }
    .planet { position:absolute; top:-6px;
      left:50%; margin-left:-6px;
      width:12px; height:12px;
      border-radius:50%; }
    @keyframes spin { to{transform:rotate(360deg)} }
    @keyframes pulse {
      0%,100%{box-shadow:0 0 40px #ff8c00}
      50%{box-shadow:0 0 60px #ffa500}
    }
  </style>
</head>
<body>
  <div class="solar-system">
    <div class="sun"></div>
    <div class="orbit" style="width:120px;height:120px;
      animation:spin 4s linear infinite">
      <div class="planet" style="background:#888"></div>
    </div>
    <div class="orbit" style="width:200px;height:200px;
      animation:spin 8s linear infinite">
      <div class="planet" style="background:#4a9"></div>
    </div>
    <div class="orbit" style="width:280px;height:280px;
      animation:spin 14s linear infinite">
      <div class="planet" style="background:#c44"></div>
    </div>
  </div>
  <script>
    // Voice narration on tap
    document.body.addEventListener('click', ()=>{
      const u = new SpeechSynthesisUtterance(
        'এটি আমাদের সৌরজগৎ!'
      );
      u.lang = 'bn-BD';
      speechSynthesis.speak(u);
    });
  </script>
</body>
</html>`;

/* ── section marker ── */
function SectionMark({ index, label }: { index: string; label: string }) {
  return (
    <p className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] mb-3 px-3 py-1 rounded-full"
      style={{ color: "rgba(232,201,168,0.6)", background: "rgba(212,165,116,0.05)", border: "1px solid rgba(212,165,116,0.1)" }}>
      <span className="font-semibold">{index}</span>
      <span style={{ width: 20, height: 1, background: "rgba(212,165,116,0.25)" }} />
      {label}
    </p>
  );
}

/* ── live solar system preview ── */
function SolarSystemPreview() {
  const planets = [
    { name: "বুধ", color: "#aaa", orbit: 60, speed: 3 },
    { name: "শুক্র", color: "#e6c27a", orbit: 90, speed: 5 },
    { name: "পৃথিবী", color: "#4a90d9", orbit: 125, speed: 8 },
    { name: "মঙ্গল", color: "#c44", orbit: 160, speed: 12 },
  ];
  return (
    <div className="relative w-72 h-72 mx-auto" style={{ background: "radial-gradient(circle, #1a1a2e, #0a0a1a)" }}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full"
        style={{ background: "radial-gradient(#ffd700,#ff8c00)", boxShadow: "0 0 30px #ff8c00" }} />
      {planets.map((p) => (
        <div key={p.name} className="absolute top-1/2 left-1/2 rounded-full border border-white/10"
          style={{ width: p.orbit * 2, height: p.orbit * 2, marginTop: -p.orbit, marginLeft: -p.orbit, animation: `spin ${p.speed}s linear infinite` }}>
          <div className="absolute rounded-full" style={{ width: 10, height: 10, background: p.color, top: -5, left: "50%", marginLeft: -5, boxShadow: `0 0 6px ${p.color}` }} />
        </div>
      ))}
    </div>
  );
}

/* ── roadmap preview ── */
function RoadmapPreview() {
  const steps = [
    { label: "ভূমিকা", color: "#d4a574", done: true },
    { label: "মূল ধারণা", color: "#95c4a8", done: true },
    { label: "উদাহরণ", color: "#95c4a8", done: true },
    { label: "অনুশীলন", color: "#e8c9a8", done: false },
    { label: "কুইজ", color: "rgba(248,242,232,0.15)", done: false },
  ];
  return (
    <div className="space-y-3">
      {steps.map((s, i) => (
        <div key={i} className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
            style={{ background: s.done ? s.color : "rgba(248,242,232,0.06)", color: s.done ? "#0a0a1a" : "rgba(248,242,232,0.3)" }}>
            {s.done ? "✓" : i + 1}
          </div>
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(248,242,232,0.06)" }}>
            <div className="h-full rounded-full transition-all" style={{ width: s.done ? "100%" : "0%", background: s.color }} />
          </div>
          <span className="text-xs font-medium w-20 text-right" style={{ color: s.done ? "#f8f2e8" : "rgba(248,242,232,0.35)" }}>{s.label}</span>
        </div>
      ))}
    </div>
  );
}

/* ── quiz preview ── */
function QuizPreview() {
  const [selected, setSelected] = useState<number | null>(null);
  const correct = 1;
  const options = ["H₂O", "CO₂", "NaCl", "O₂"];
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium" style={{ color: "rgba(248,242,232,0.7)" }}>পানির রাসায়নিক সংকেত কী?</p>
      {options.map((opt, i) => {
        const isCorrect = selected === i && i === correct;
        const isWrong = selected === i && i !== correct;
        return (
          <button key={i} onClick={() => setSelected(i)}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all"
            style={{
              background: isCorrect ? "rgba(149,196,168,0.15)" : isWrong ? "rgba(231,111,81,0.15)" : "rgba(248,242,232,0.04)",
              border: `1px solid ${isCorrect ? "rgba(149,196,168,0.3)" : isWrong ? "rgba(231,111,81,0.3)" : "rgba(248,242,232,0.06)"}`,
              color: isCorrect ? "#95c4a8" : isWrong ? "#e76f51" : "rgba(248,242,232,0.6)",
            }}>
            {opt}
            {isCorrect && " ✓"}
            {isWrong && " ✗"}
          </button>
        );
      })}
      {selected !== null && (
        <p className="text-xs mt-2" style={{ color: selected === correct ? "#95c4a8" : "#e76f51" }}>
          {selected === correct ? "🎉 সঠিক! পানি = H₂O" : "❌ আবার চেষ্টা করো!"}
        </p>
      )}
    </div>
  );
}

/* ── main page ── */
export default function HtmlMagic() {
  const [activeCat, setActiveCat] = useState("kids");
  const [tab, setTab] = useState<"html" | "preview">("preview");
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(SAMPLE_HTML).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const currentCat = CATEGORIES.find((c) => c.id === activeCat)!;

  return (
    <>
      <PageHero
        eyebrow="✦ HTML Magic"
        title={<>HTML দিয়ে শেখা <em className="font-editorial italic" style={{ color: "#e8c9a8" }}>মজার</em></>}
        subtitle="Psyren-এ HTML ফাইল ব্যবহার করে যেকোনো টপিককে জীবন্ত, ইন্টারঅ্যাক্টিভ ও মজাদার করে তোলো — বাচ্চা থেকে বিশ্ববিদ্যালয়, সবাই জন্য।"
      />

      {/* ── intro ── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <Reveal>
          <div className="rounded-2xl border border-white/[0.04] p-6 md:p-10"
            style={{ background: "linear-gradient(165deg, rgba(18,18,26,0.6), rgba(12,12,18,0.85))" }}>
            <h2 className="text-xl md:text-2xl font-semibold mb-4" style={{ color: "#f8f2e8" }}>
              HTML কী? সহজ করে বুঝিয়ে দিই! 🤝
            </h2>
            <div className="space-y-4 text-sm md:text-base leading-relaxed" style={{ color: "rgba(248,242,232,0.5)" }}>
              <p>
                <strong style={{ color: "#f8f2e8" }}>HTML</strong> হলো ওয়েবসাইট বানানোর ভাষা — কিন্তু তোমাকে কোডার হতে হবে না!
                Psyren-এ তুমি যেকোনো <code style={{ fontFamily: "monospace", background: "rgba(248,242,232,0.06)", padding: "2px 6px", borderRadius: 4, color: "#e8c9a8" }}>.html</code> ফাইল খুলতে পারো — ঠিক যেমন PDF বা EPUB খোলো।
              </p>
              <p>
                এই পেজে আমরা তোমাকে <strong style={{ color: "#f8f2e8" }}>রেডিমেড টেমপ্লেট</strong> দিচ্ছি — শুধু ডাউনলোড করো, Psyren-এ ওপেন করো, আর শেখা শুরু!
                চাইলে নিজেও বানাতে পারো — ChatGPT বা Gemini-কে বলো "এই টপিকের HTML বানাও" — সে বানিয়ে দেবে।
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {["CSS Animation", "SVG Diagrams", "JavaScript Quiz", "Web Audio", "Speech Synthesis", "Canvas"].map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full text-xs font-medium"
                    style={{ background: "rgba(212,165,116,0.08)", border: "1px solid rgba(212,165,116,0.12)", color: "rgba(232,201,168,0.7)" }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── live demos ── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <SectionMark index="01" label="লাইভ ডেমো" />
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8" style={{ color: "#f8f2e8" }}>
          এমনই দেখাবে তোমার নোট
        </h2>

        <div className="grid md:grid-cols-3 gap-5">
          {/* Solar System */}
          <Reveal className="rounded-2xl border border-white/[0.04] p-5 overflow-hidden"
            style={{ background: "linear-gradient(165deg, rgba(18,18,26,0.7), rgba(12,12,18,0.9))" }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🪐</span>
              <div>
                <p className="text-sm font-semibold" style={{ color: "#f8f2e8" }}>সৌরজগৎ</p>
                <p className="text-xs" style={{ color: "rgba(248,242,232,0.35)" }}>বাচ্চাদের জন্য</p>
              </div>
            </div>
            <SolarSystemPreview />
            <p className="text-xs mt-4 text-center" style={{ color: "rgba(248,242,232,0.3)" }}>
              ট্যাপ করো → ভয়েস ন্যারেশন শুনবে 🔊
            </p>
          </Reveal>

          {/* Roadmap */}
          <Reveal delay={80} className="rounded-2xl border border-white/[0.04] p-5"
            style={{ background: "linear-gradient(165deg, rgba(18,18,26,0.7), rgba(12,12,18,0.9))" }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🗺️</span>
              <div>
                <p className="text-sm font-semibold" style={{ color: "#f8f2e8" }}>টপিক রোডম্যাপ</p>
                <p className="text-xs" style={{ color: "rgba(248,242,232,0.35)" }}>কলেজ / ইউনি</p>
              </div>
            </div>
            <RoadmapPreview />
          </Reveal>

          {/* Quiz */}
          <Reveal delay={160} className="rounded-2xl border border-white/[0.04] p-5"
            style={{ background: "linear-gradient(165deg, rgba(18,18,26,0.7), rgba(12,12,18,0.9))" }}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🧠</span>
              <div>
                <p className="text-sm font-semibold" style={{ color: "#f8f2e8" }}>ইন্টারঅ্যাক্টিভ কুইজ</p>
                <p className="text-xs" style={{ color: "rgba(248,242,232,0.35)" }}>সব লেভেল</p>
              </div>
            </div>
            <QuizPreview />
          </Reveal>
        </div>
      </section>

      {/* ── code preview ── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <SectionMark index="02" label="কোড দেখো" />
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8" style={{ color: "#f8f2e8" }}>
          এটাই সেই HTML — সহজ না?
        </h2>

        <div className="rounded-2xl border border-white/[0.06] overflow-hidden"
          style={{ background: "linear-gradient(165deg, rgba(18,18,26,0.8), rgba(10,10,14,0.95))" }}>
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.04]">
            <div className="flex gap-1.5">
              <i className="h-2.5 w-2.5 rounded-full" style={{ background: "rgba(212,165,116,0.5)" }} />
              <i className="h-2.5 w-2.5 rounded-full" style={{ background: "rgba(220,196,160,0.5)" }} />
              <i className="h-2.5 w-2.5 rounded-full" style={{ background: "rgba(149,196,168,0.5)" }} />
            </div>
            <div className="flex gap-1">
              {(["preview", "html"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
                  style={{
                    background: tab === t ? "rgba(212,165,116,0.12)" : "transparent",
                    color: tab === t ? "#e8c9a8" : "rgba(248,242,232,0.4)",
                  }}>
                  {t === "preview" ? "👁 Preview" : "📝 HTML"}
                </button>
              ))}
            </div>
            <button onClick={copyCode} className="px-3 py-1 rounded-lg text-xs font-medium transition-all"
              style={{ background: copied ? "rgba(149,196,168,0.15)" : "rgba(248,242,232,0.05)", color: copied ? "#95c4a8" : "rgba(248,242,232,0.5)" }}>
              {copied ? "✓ Copied" : "Copy"}
            </button>
          </div>
          {tab === "html" ? (
            <pre className="p-5 text-xs leading-6 overflow-x-auto font-mono" style={{ color: "rgba(248,242,232,0.45)" }}>
              {SAMPLE_HTML}
            </pre>
          ) : (
            <div className="p-8 flex justify-center items-center min-h-[320px]" style={{ background: "#0a0a1a" }}>
              <SolarSystemPreview />
            </div>
          )}
        </div>
      </section>

      {/* ── categories ── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <SectionMark index="03" label="টেমপ্লেট ক্যাটেগরি" />
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8" style={{ color: "#f8f2e8" }}>
          তোমার লেভেল বেছে নাও
        </h2>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button key={cat.id} onClick={() => setActiveCat(cat.id)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center gap-2"
              style={{
                background: activeCat === cat.id ? `${cat.color}18` : "rgba(248,242,232,0.03)",
                border: `1px solid ${activeCat === cat.id ? `${cat.color}30` : "rgba(248,242,232,0.05)"}`,
                color: activeCat === cat.id ? cat.color : "rgba(248,242,232,0.5)",
              }}>
              <span className="text-lg">{cat.emoji}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Active category */}
        <Reveal>
          <div className="rounded-2xl border border-white/[0.04] p-6 md:p-8"
            style={{ background: "linear-gradient(165deg, rgba(18,18,26,0.6), rgba(12,12,18,0.85))" }}>
            <div className="flex items-start gap-3 mb-6">
              <span className="text-4xl">{currentCat.emoji}</span>
              <div>
                <h3 className="text-xl font-semibold mb-1" style={{ color: "#f8f2e8" }}>{currentCat.label}</h3>
                <p className="text-xs mb-3" style={{ color: "rgba(248,242,232,0.35)" }}>{currentCat.labelEn}</p>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(248,242,232,0.5)" }}>{currentCat.blurb}</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {currentCat.examples.map((ex, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-white/[0.04] transition-all hover:border-white/[0.08]"
                  style={{ background: "rgba(248,242,232,0.02)" }}>
                  <span className="text-2xl w-10 text-center">{ex.icon}</span>
                  <div>
                    <p className="text-sm font-medium" style={{ color: "#f8f2e8" }}>{ex.title}</p>
                    <p className="text-xs" style={{ color: "rgba(248,242,232,0.35)" }}>{ex.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="px-5 py-2.5 rounded-xl text-sm font-semibold transition-all"
                style={{ background: `linear-gradient(135deg, ${currentCat.color}, ${currentCat.color}cc)`, color: "#0a0a1a" }}>
                টেমপ্লেট ডাউনলোড করো ↓
              </button>
              <GhostButton to="/formats">আরও ফরম্যাট দেখো →</GhostButton>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── features ── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <SectionMark index="04" label="কী কী পারবে" />
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8" style={{ color: "#f8f2e8" }}>
          HTML নোটে যা যা সম্ভব
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f, i) => (
            <Reveal key={i} delay={i * 60}
              className="rounded-2xl border border-white/[0.04] p-5 transition-all hover:border-white/[0.08] hover:-translate-y-1"
              style={{ background: "linear-gradient(165deg, rgba(18,18,26,0.7), rgba(12,12,18,0.9))" }}>
              <span className="text-3xl mb-3 block">{f.icon}</span>
              <h3 className="text-sm font-semibold mb-2" style={{ color: "#f8f2e8" }}>{f.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "rgba(248,242,232,0.4)" }}>{f.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── how to use ── */}
      <section className="max-w-5xl mx-auto px-6 pb-20">
        <SectionMark index="05" label="কীভাবে ব্যবহার করবে" />
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-8" style={{ color: "#f8f2e8" }}>
          মাত্র ৩ ধাপে শুরু করো
        </h2>

        <div className="space-y-4">
          {[
            { n: "01", title: "টেমপ্লেট ডাউনলোড করো", desc: "উপরের ক্যাটেগরি থেকে তোমার পছন্দের টেমপ্লেট বেছে নাও — অথবা ChatGPT/Gemini-কে বলো 'এই টপিকের interactive HTML বানাও'।" },
            { n: "02", title: "Psyren-এ ওপেন করো", desc: ".html ফাইলটি Psyren-এ নাও — PDF বা EPUB-এর মতোই সহজে ওপেন হবে, অফলাইনে চলবে।" },
            { n: "03", title: "শেখা শুরু!", desc: "অ্যানিমেশন দেখো, কুইজ দাও, ভয়েস শোনো, সাউন্ড ইফেক্ট উপভোগ করো — মজা করে শেখো!" },
          ].map((step, i) => (
            <Reveal key={i} delay={i * 80}
              className="flex gap-4 rounded-2xl border border-white/[0.04] p-5"
              style={{ background: "linear-gradient(165deg, rgba(18,18,26,0.6), rgba(12,12,18,0.85))" }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 font-mono text-sm font-bold"
                style={{ background: "rgba(212,165,116,0.08)", border: "1px solid rgba(212,165,116,0.15)", color: "#e8c9a8" }}>
                {step.n}
              </div>
              <div>
                <h3 className="text-base font-semibold mb-1" style={{ color: "#f8f2e8" }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "rgba(248,242,232,0.45)" }}>{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-5xl mx-auto px-6 pb-28">
        <Reveal>
          <div className="rounded-3xl border border-white/[0.06] p-8 md:p-14 text-center relative overflow-hidden"
            style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,165,116,0.1), transparent 50%), linear-gradient(165deg, rgba(18,18,26,0.85), rgba(10,10,14,0.95))" }}>
            <div className="absolute top-0 left-0 w-full h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(212,165,116,0.3), transparent)" }} />
            <span className="text-5xl mb-4 block">✨</span>
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-4" style={{ color: "#f8f2e8" }}>
              শেখা এতটা মজার হতে পারে!
            </h2>
            <p className="max-w-xl mx-auto text-base leading-relaxed mb-8" style={{ color: "rgba(248,242,232,0.45)" }}>
              Psyren-এর সাথে HTML-এর শক্তি মিলিয়ে যেকোনো টপিককে জীবন্ত করো — বাচ্চা থেকে গবেষক, সবার জন্য।
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/formats" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all"
                style={{ background: "linear-gradient(135deg, #e8c9a8, #d4a574)", color: "#0a0a1a" }}>
                ফরম্যাট দেখো →
              </Link>
              <GhostButton to="/faq">প্রশ্ন থাকলে FAQ দেখো</GhostButton>
            </div>
          </div>
        </Reveal>
      </section>

      <style>{`
        @keyframes spin { to { transform: translate(-50%, -50%) rotate(360deg); } }
      `}</style>
    </>
  );
}
