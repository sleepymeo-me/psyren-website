import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ---------- canvas textures (no network) ---------- */
function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

function makeScreenTexture() {
  const W = 540, H = 1120;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#0f0c1d"); bg.addColorStop(1, "#06050c");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // status + app bar
  g.fillStyle = "#a1a1aa"; g.font = "600 22px system-ui"; g.fillText("9:41", 36, 52);
  g.fillStyle = "#fff"; g.font = "700 34px system-ui"; g.fillText("AI Chat Studio", 36, 128);
  g.fillStyle = "#8b5cf6"; rr(g, 380, 96, 124, 44, 22); g.fill();
  g.fillStyle = "#fff"; g.font = "700 20px system-ui"; g.fillText("A4 PDF", 404, 125);
  // page
  g.fillStyle = "#f8f7fc"; rr(g, 30, 168, W - 60, 880, 22); g.fill();
  g.fillStyle = "#18181b"; g.font = "800 30px Georgia, serif"; g.fillText("Quantum Mechanics — Notes", 60, 228);
  g.fillStyle = "#8b5cf6"; g.fillRect(60, 244, 120, 5);
  const line = (y: number, w: number, col = "#d4d4d8") => { g.fillStyle = col; rr(g, 60, y, w, 12, 6); g.fill(); };
  line(278, 400); line(302, 360); line(326, 380);
  // equation box
  g.fillStyle = "#ede9fe"; rr(g, 60, 360, 420, 92, 14); g.fill();
  g.fillStyle = "#4c1d95"; g.font = "italic 34px Georgia, serif"; g.fillText("iħ ∂ψ/∂t = Ĥψ", 120, 418);
  // table
  g.strokeStyle = "#c4b5fd"; g.lineWidth = 2;
  for (let r = 0; r < 4; r++) for (let col = 0; col < 3; col++) { g.strokeRect(60 + col * 140, 480 + r * 44, 140, 44); }
  g.fillStyle = "#ddd6fe"; g.fillRect(61, 481, 418, 42);
  g.fillStyle = "#3f3f46"; g.font = "600 18px system-ui";
  ["State", "Energy", "Spin"].forEach((t, i) => g.fillText(t, 76 + i * 140, 508));
  g.font = "16px system-ui"; g.fillStyle = "#52525b";
  [["n=1", "−13.6 eV", "½"], ["n=2", "−3.4 eV", "½"], ["n=3", "−1.5 eV", "½"]].forEach((row, r) => row.forEach((t, i) => g.fillText(t, 76 + i * 140, 552 + r * 44)));
  // mermaid-ish flowchart
  const box = (x: number, y: number, t: string, col: string) => { g.fillStyle = col; rr(g, x, y, 120, 50, 12); g.fill(); g.fillStyle = "#fff"; g.font = "700 17px system-ui"; g.fillText(t, x + 18, y + 31); };
  box(60, 690, "Observe", "#8b5cf6"); box(210, 690, "Collapse", "#06b6d4"); box(360, 690, "Measure", "#ec4899");
  g.strokeStyle = "#71717a"; g.lineWidth = 3;
  [[180, 715, 210], [330, 715, 360]].forEach(([a, y, b]) => { g.beginPath(); g.moveTo(a, y); g.lineTo(b - 6, y); g.stroke(); });
  line(780, 410); line(804, 330); line(828, 390);
  // bengali text sample
  g.fillStyle = "#3f3f46"; g.font = "600 24px 'Hind Siliguri', 'Noto Sans Bengali', system-ui"; g.fillText("পড়ুন • শিখুন • নোট করুন", 60, 892);
  line(920, 360, "#e4e4e7"); line(944, 300, "#e4e4e7");
  g.fillStyle = "#a1a1aa"; g.font = "16px system-ui"; g.fillText("Page 1 / 4  •  A4 210×297 mm", 60, 1012);
  // bottom bar
  g.fillStyle = "rgba(255,255,255,.08)"; rr(g, 150, 1074, 240, 8, 4); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

function makeCardTexture(label: string, sub: string, c1: string, c2: string) {
  const W = 320, H = 420;
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d")!;
  const grd = g.createLinearGradient(0, 0, W, H); grd.addColorStop(0, c1); grd.addColorStop(1, c2);
  g.fillStyle = grd; rr(g, 0, 0, W, H, 34); g.fill();
  g.fillStyle = "rgba(255,255,255,.18)"; rr(g, 28, 28, 72, 72, 18); g.fill();
  g.fillStyle = "rgba(255,255,255,.9)"; for (let i = 0; i < 5; i++) { rr(g, 28, 150 + i * 30, i % 2 ? 200 : 260, 12, 6); g.globalAlpha = .35; g.fill(); }
  g.globalAlpha = 1; g.fillStyle = "#fff"; g.font = "800 70px system-ui"; g.fillText(label, 28, 370);
  g.font = "600 22px system-ui"; g.globalAlpha = .8; g.fillText(sub, 30, 400 - 70 - 64); g.globalAlpha = 1;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/* ---------- objects ---------- */
function Phone() {
  const tex = useMemo(makeScreenTexture, []);
  return (
    <group>
      <RoundedBox args={[2.25, 4.6, 0.24]} radius={0.28} smoothness={6}>
        <meshPhysicalMaterial color="#17142a" metalness={0.85} roughness={0.25} clearcoat={1} clearcoatRoughness={0.15} />
      </RoundedBox>
      <mesh position={[0, 0, 0.125]}>
        <planeGeometry args={[2.05, 4.36]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
      {/* camera pill */}
      <mesh position={[0, 2.02, 0.128]}>
        <circleGeometry args={[0.05, 24]} />
        <meshBasicMaterial color="#000" />
      </mesh>
    </group>
  );
}

const CARDS = [
  ["PDF", "Documents", "#7c3aed", "#4c1d95"],
  ["EPUB", "Books", "#0891b2", "#164e63"],
  ["CBZ", "Comics", "#db2777", "#831843"],
  ["DOCX", "Office", "#2563eb", "#1e3a8a"],
  ["TeX", "Math", "#059669", "#064e3b"],
  ["MD", "Notes", "#ea580c", "#7c2d12"],
  ["AI", "Chat notes", "#9333ea", "#0e7490"],
  ["DjVu", "Scans", "#ca8a04", "#713f12"],
] as const;

function OrbitCards() {
  const group = useRef<THREE.Group>(null!);
  const textures = useMemo(() => CARDS.map(([l, s, a, b]) => makeCardTexture(l, s, a, b)), []);
  useFrame((_, dt) => { group.current.rotation.y += dt * 0.18; });
  return (
    <group ref={group} rotation={[0.18, 0, 0.06]}>
      {textures.map((t, i) => {
        const a = (i / textures.length) * Math.PI * 2;
        const r = 3.6;
        return (
          <Float key={i} speed={1.6} rotationIntensity={0.5} floatIntensity={0.8}>
            <mesh position={[Math.cos(a) * r, Math.sin(i * 1.7) * 0.9, Math.sin(a) * r]} rotation={[0, -a + Math.PI / 2, 0]}>
              <planeGeometry args={[0.96, 1.26]} />
              <meshBasicMaterial map={t} transparent side={THREE.DoubleSide} toneMapped={false} />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

function Rings() {
  const a = useRef<THREE.Mesh>(null!); const b = useRef<THREE.Mesh>(null!);
  useFrame((_, dt) => { a.current.rotation.z += dt * 0.2; b.current.rotation.z -= dt * 0.12; });
  return (
    <group rotation={[Math.PI / 2.2, 0, 0]}>
      <mesh ref={a}><torusGeometry args={[3.6, 0.008, 8, 200]} /><meshBasicMaterial color="#a78bfa" transparent opacity={0.6} /></mesh>
      <mesh ref={b}><torusGeometry args={[4.4, 0.005, 8, 200]} /><meshBasicMaterial color="#22d3ee" transparent opacity={0.35} /></mesh>
    </group>
  );
}

function Particles({ count = 900 }) {
  const ref = useRef<THREE.Points>(null!);
  const geo = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 5 + Math.random() * 9, t = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
      p[i * 3] = r * Math.sin(ph) * Math.cos(t); p[i * 3 + 1] = r * Math.sin(ph) * Math.sin(t) * 0.6; p[i * 3 + 2] = r * Math.cos(ph);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p, 3)); return g;
  }, [count]);
  useFrame((_, dt) => { ref.current.rotation.y -= dt * 0.02; });
  return (
    <points ref={ref} geometry={geo}>
      <pointsMaterial size={0.035} color="#c4b5fd" transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Rig() {
  const { camera, pointer } = useThree();
  const root = useRef<THREE.Group>(null!);
  useFrame((state) => {
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);
    camera.position.x += (pointer.x * 1.2 - camera.position.x) * 0.04;
    camera.position.y += (pointer.y * 0.8 + 0.3 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
    if (root.current) {
      root.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.25 - 0.35 + scroll * 0.9;
      root.current.position.y = -scroll * 1.2;
    }
  });
  return (
    <group ref={root}>
      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.6}>
        <Phone />
      </Float>
    </group>
  );
}

export default function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0.3, 9], fov: 42 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#e9d5ff" />
      <pointLight position={[-5, -2, 3]} intensity={30} color="#22d3ee" />
      <pointLight position={[5, -3, -2]} intensity={30} color="#f472b6" />
      <Rig />
      <OrbitCards />
      <Rings />
      <Particles />
    </Canvas>
  );
}
