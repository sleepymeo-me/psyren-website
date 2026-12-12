import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

function roundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function makeScreenTexture() {
  const width = 540;
  const height = 1120;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  const backdrop = ctx.createLinearGradient(0, 0, 0, height);
  backdrop.addColorStop(0, "#18171a");
  backdrop.addColorStop(1, "#0d0d10");
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, width, height);

  // A tiny, locally drawn app screen means the product model never requests images.
  ctx.fillStyle = "#aaa39a";
  ctx.font = "600 22px system-ui";
  ctx.fillText("9:41", 36, 52);
  ctx.fillStyle = "#f6f0e7";
  ctx.font = "700 34px system-ui";
  ctx.fillText("AI Chat Studio", 36, 128);
  ctx.fillStyle = "#b98667";
  roundedRect(ctx, 380, 96, 124, 44, 22);
  ctx.fill();
  ctx.fillStyle = "#211a17";
  ctx.font = "700 20px system-ui";
  ctx.fillText("A4 PDF", 404, 125);

  ctx.fillStyle = "#f1eee7";
  roundedRect(ctx, 30, 168, width - 60, 880, 22);
  ctx.fill();
  ctx.fillStyle = "#292723";
  ctx.font = "800 30px Georgia, serif";
  ctx.fillText("Quantum Mechanics — Notes", 60, 228);
  ctx.fillStyle = "#b98667";
  ctx.fillRect(60, 244, 120, 5);

  const line = (y: number, lineWidth: number, color = "#d4d0c7") => {
    ctx.fillStyle = color;
    roundedRect(ctx, 60, y, lineWidth, 12, 6);
    ctx.fill();
  };

  line(278, 400);
  line(302, 360);
  line(326, 380);

  ctx.fillStyle = "#eee5d8";
  roundedRect(ctx, 60, 360, 420, 92, 14);
  ctx.fill();
  ctx.fillStyle = "#694938";
  ctx.font = "italic 34px Georgia, serif";
  ctx.fillText("iħ ∂ψ/∂t = Ĥψ", 120, 418);

  ctx.strokeStyle = "#c3a58c";
  ctx.lineWidth = 2;
  for (let row = 0; row < 4; row++) {
    for (let column = 0; column < 3; column++) {
      ctx.strokeRect(60 + column * 140, 480 + row * 44, 140, 44);
    }
  }
  ctx.fillStyle = "#e6d4c0";
  ctx.fillRect(61, 481, 418, 42);
  ctx.fillStyle = "#504a43";
  ctx.font = "600 18px system-ui";
  ["State", "Energy", "Spin"].forEach((text, index) => ctx.fillText(text, 76 + index * 140, 508));
  ctx.font = "16px system-ui";
  ctx.fillStyle = "#5c5852";
  [["n=1", "−13.6 eV", "½"], ["n=2", "−3.4 eV", "½"], ["n=3", "−1.5 eV", "½"]]
    .forEach((row, rowIndex) => row.forEach((text, columnIndex) => ctx.fillText(text, 76 + columnIndex * 140, 552 + rowIndex * 44)));

  const diagramBox = (x: number, y: number, label: string, color: string) => {
    ctx.fillStyle = color;
    roundedRect(ctx, x, y, 120, 50, 12);
    ctx.fill();
    ctx.fillStyle = "#fffaf2";
    ctx.font = "700 17px system-ui";
    ctx.fillText(label, x + 18, y + 31);
  };

  diagramBox(60, 690, "Observe", "#886d60");
  diagramBox(210, 690, "Collapse", "#718f88");
  diagramBox(360, 690, "Measure", "#a27270");
  ctx.strokeStyle = "#8f887e";
  ctx.lineWidth = 3;
  [[180, 715, 210], [330, 715, 360]].forEach(([fromX, y, toX]) => {
    ctx.beginPath();
    ctx.moveTo(fromX, y);
    ctx.lineTo(toX - 6, y);
    ctx.stroke();
  });

  line(780, 410);
  line(804, 330);
  line(828, 390);
  ctx.fillStyle = "#514a43";
  ctx.font = "600 24px 'Hind Siliguri', 'Noto Sans Bengali', system-ui";
  ctx.fillText("পড়ুন • শিখুন • নোট করুন", 60, 892);
  line(920, 360, "#e4e0d7");
  line(944, 300, "#e4e0d7");
  ctx.fillStyle = "#999187";
  ctx.font = "16px system-ui";
  ctx.fillText("Page 1 / 4  •  A4 210×297 mm", 60, 1012);
  ctx.fillStyle = "rgba(40, 34, 29, .13)";
  roundedRect(ctx, 150, 1074, 240, 8, 4);
  ctx.fill();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function makeDocumentTexture(label: string, subtitle: string, top: string, bottom: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 320;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  const gradient = ctx.createLinearGradient(0, 0, 320, 420);
  gradient.addColorStop(0, top);
  gradient.addColorStop(1, bottom);
  ctx.fillStyle = gradient;
  roundedRect(ctx, 0, 0, 320, 420, 34);
  ctx.fill();
  ctx.fillStyle = "rgba(246, 239, 226, .12)";
  roundedRect(ctx, 28, 28, 72, 72, 18);
  ctx.fill();
  ctx.fillStyle = "rgba(246, 239, 226, .7)";
  for (let row = 0; row < 5; row++) {
    roundedRect(ctx, 28, 150 + row * 30, row % 2 ? 200 : 260, 9, 5);
    ctx.globalAlpha = 0.4;
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#fff8ef";
  ctx.font = "800 70px system-ui";
  ctx.fillText(label, 28, 370);
  ctx.font = "600 22px system-ui";
  ctx.globalAlpha = 0.78;
  ctx.fillText(subtitle, 30, 266);
  ctx.globalAlpha = 1;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function Phone() {
  const screen = useMemo(makeScreenTexture, []);

  return (
    <group>
      <RoundedBox args={[2.25, 4.6, 0.24]} radius={0.28} smoothness={6}>
        <meshPhysicalMaterial color="#201d1b" metalness={0.72} roughness={0.25} clearcoat={1} clearcoatRoughness={0.17} />
      </RoundedBox>
      <mesh position={[0, 0, 0.126]}>
        <planeGeometry args={[2.05, 4.36]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.02, 0.132]}>
        <capsuleGeometry args={[0.045, 0.14, 4, 12]} />
        <meshBasicMaterial color="#171514" />
      </mesh>
      <mesh position={[-1.135, 0.1, 0]}>
        <boxGeometry args={[0.035, 0.55, 0.1]} />
        <meshStandardMaterial color="#b98667" metalness={0.56} roughness={0.38} />
      </mesh>
    </group>
  );
}

const DOCUMENTS = [
  ["PDF", "Papers", "#84665e", "#493a39"],
  ["EPUB", "Books", "#607e77", "#344c4a"],
  ["CBZ", "Comics", "#946c70", "#553b45"],
  ["DOCX", "Office", "#64747e", "#35464f"],
  ["TeX", "Math", "#8c8967", "#52513e"],
  ["MD", "Notes", "#ae7958", "#67483a"],
  ["AI", "Study", "#7f6b7c", "#493d4c"],
  ["DjVu", "Scans", "#9b8155", "#5e4d39"],
] as const;

function OrbitCards({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const textures = useMemo(
    () => DOCUMENTS.map(([label, subtitle, top, bottom]) => makeDocumentTexture(label, subtitle, top, bottom)),
    [],
  );

  useFrame((_, delta) => {
    if (animate && group.current) group.current.rotation.y += delta * 0.085;
  });

  return (
    // The group spins as a unit, so keep every card's *lowest* z on the far
    // side of the phone. Otherwise the front of the ring sweeps over the screen.
    <group ref={group} position={[0, 0, -3.15]} rotation={[0.12, 0, 0.05]}>
      {textures.map((texture, index) => {
        const angle = (index / textures.length) * Math.PI * 2;
        const radius = 2.85;
        const lift = Math.sin(index * 1.9) * 0.62;
        return (
          <Float key={DOCUMENTS[index][0]} speed={animate ? 1.1 : 0} rotationIntensity={animate ? 0.16 : 0} floatIntensity={animate ? 0.4 : 0}>
            <mesh
              position={[Math.cos(angle) * radius, lift, Math.sin(angle) * radius]}
              rotation={[0, Math.PI / 2 - angle, 0]}
            >
              <planeGeometry args={[0.78, 1.02]} />
              <meshBasicMaterial map={texture} transparent side={THREE.FrontSide} toneMapped={false} />
            </mesh>
          </Float>
        );
      })}
    </group>
  );
}

function OrbitRings({ animate }: { animate: boolean }) {
  const inner = useRef<THREE.Mesh>(null!);
  const outer = useRef<THREE.Mesh>(null!);

  useFrame((_, delta) => {
    if (!animate) return;
    inner.current.rotation.z += delta * 0.14;
    outer.current.rotation.z -= delta * 0.08;
  });

  return (
    <group position={[0, 0, -3.2]} rotation={[Math.PI / 2.2, 0, 0]}>
      <mesh ref={inner}>
        <torusGeometry args={[3.05, 0.008, 8, 180]} />
        <meshBasicMaterial color="#d5b391" transparent opacity={0.38} />
      </mesh>
      <mesh ref={outer}>
        <torusGeometry args={[3.62, 0.005, 8, 180]} />
        <meshBasicMaterial color="#a9c3b5" transparent opacity={0.24} />
      </mesh>
    </group>
  );
}

function Dust({ count = 320, animate }: { count?: number; animate: boolean }) {
  const points = useRef<THREE.Points>(null!);
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let index = 0; index < count; index++) {
      const radius = 5 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[index * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[index * 3 + 2] = radius * Math.cos(phi);
    }
    const buffer = new THREE.BufferGeometry();
    buffer.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return buffer;
  }, [count]);

  useFrame((_, delta) => {
    if (animate && points.current) points.current.rotation.y -= delta * 0.016;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial size={0.028} color="#e4c4a0" transparent opacity={0.58} sizeAttenuation depthWrite={false} />
    </points>
  );
}

function SceneRig({ animate }: { animate: boolean }) {
  const { camera, pointer } = useThree();
  const model = useRef<THREE.Group>(null!);

  useFrame((state) => {
    camera.position.x += ((animate ? pointer.x * 0.62 : 0) - camera.position.x) * 0.035;
    camera.position.y += ((animate ? pointer.y * 0.38 + 0.2 : 0.2) - camera.position.y) * 0.035;
    camera.lookAt(0, 0, 0);

    if (model.current && animate) {
      const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.1);
      model.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.19 - 0.3 + scroll * 0.4;
      model.current.position.y = -scroll * 0.52;
    }
  });

  return (
    <group ref={model} rotation={[0, -0.3, 0]}>
      <Float speed={animate ? 0.9 : 0} rotationIntensity={animate ? 0.12 : 0} floatIntensity={animate ? 0.34 : 0}>
        <Phone />
      </Float>
    </group>
  );
}

export default function Scene3D({ fallback }: { fallback?: ReactNode }) {
  const reducedMotion = useReducedMotion();
  const animate = !reducedMotion;

  return (
    <Canvas
      fallback={fallback}
      camera={{ position: [0, 0.35, 9.4], fov: 44 }}
      dpr={[1, 1.5]}
      frameloop={reducedMotion ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance", stencil: false }}
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.72} />
      <directionalLight position={[4, 6, 5]} intensity={2} color="#fff2df" />
      <pointLight position={[-5, -2, 3]} intensity={18} color="#b98667" />
      <pointLight position={[5, -3, -2]} intensity={12} color="#91b8a9" />
      <SceneRig animate={animate} />
      <OrbitCards animate={animate} />
      <OrbitRings animate={animate} />
      <Dust animate={animate} />
    </Canvas>
  );
}
