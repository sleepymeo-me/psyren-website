import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* hooks                                                               */
/* ------------------------------------------------------------------ */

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

/**
 * Phones and tablets get a cheaper scene: fewer pixels, no antialiasing, fewer
 * particles and simpler materials. Coarse pointers and narrow viewports both
 * count, because a small laptop window struggles for the same reasons.
 */
function useLowPowerDevice() {
  const [lowPower, setLowPower] = useState(
    () => window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 1024,
  );

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)");
    const narrow = window.matchMedia("(max-width: 1023px)");
    const update = () => setLowPower(coarse.matches || narrow.matches);
    update();
    coarse.addEventListener("change", update);
    narrow.addEventListener("change", update);
    return () => {
      coarse.removeEventListener("change", update);
      narrow.removeEventListener("change", update);
    };
  }, []);

  return lowPower;
}

/* ------------------------------------------------------------------ */
/* canvas textures                                                     */
/* ------------------------------------------------------------------ */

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

/**
 * Document cards are seen small, so the format name is the hero of the card
 * and everything else is quiet. Big centred type stays legible even at 60 px.
 */
function makeDocumentTexture(label: string, subtitle: string, top: string, bottom: string, accent: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 340;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.Texture();

  const gradient = ctx.createLinearGradient(0, 0, 256, 340);
  gradient.addColorStop(0, top);
  gradient.addColorStop(1, bottom);

  roundedRect(ctx, 1, 1, 254, 338, 26);
  ctx.fillStyle = gradient;
  ctx.fill();

  // paper texture: a couple of faint rules so the card reads as a document
  ctx.globalAlpha = 0.16;
  ctx.fillStyle = "#fff8ef";
  for (let row = 0; row < 4; row++) {
    roundedRect(ctx, 24, 34 + row * 18, row % 2 ? 132 : 176, 7, 3.5);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // folded corner
  ctx.fillStyle = "rgba(255, 248, 238, 0.22)";
  ctx.beginPath();
  ctx.moveTo(206, 1);
  ctx.lineTo(255, 50);
  ctx.lineTo(206, 50);
  ctx.closePath();
  ctx.fill();

  // format name
  ctx.fillStyle = "#fff8ef";
  ctx.font = "700 66px 'Space Grotesk', 'DM Sans', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, 128, 178);

  // rule + category
  ctx.fillStyle = accent;
  roundedRect(ctx, 108, 196, 40, 3, 1.5);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 248, 239, 0.82)";
  ctx.font = "600 15px system-ui, sans-serif";
  ctx.fillText(subtitle.toUpperCase(), 128, 226);
  ctx.textAlign = "left";

  roundedRect(ctx, 1, 1, 254, 338, 26);
  ctx.strokeStyle = "rgba(255, 248, 238, 0.16)";
  ctx.lineWidth = 2;
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

/* ------------------------------------------------------------------ */
/* model                                                               */
/* ------------------------------------------------------------------ */

const DOCUMENTS = [
  ["PDF", "Papers", "#8a6a5f", "#433433", "#e8c9a8"],
  ["EPUB", "Books", "#5f7f76", "#2f4643", "#a9d3c4"],
  ["MOBI", "E-books", "#6f7059", "#3a3a2c", "#d8d3a4"],
  ["FB2", "FictionBook", "#7a6379", "#3b2f3f", "#d2b3d0"],
  ["DjVu", "Scans", "#8d7554", "#453725", "#e4c9a0"],
  ["CBZ", "Comics", "#98666b", "#4b3034", "#eeb3b4"],
  ["CBR", "Comics", "#8a5f55", "#402c28", "#e7b6a4"],
  ["DOCX", "Office", "#5e7079", "#2f3a40", "#b9d3dd"],
  ["PPTX", "Slides", "#7d6552", "#3c3026", "#e6c6a4"],
  ["XLSX", "Sheets", "#54705c", "#2a3a30", "#b3dbc0"],
  ["CSV", "Data", "#6b6a7d", "#343342", "#c6c3e0"],
  ["MD", "Notes", "#9a6f52", "#47322a", "#f0c8a4"],
  ["TeX", "Math", "#7d7860", "#3d3a2d", "#dcd6ad"],
  ["HTML", "Web", "#6a6270", "#343039", "#cfbfd6"],
  ["TXT", "Plain text", "#77705f", "#3a352d", "#ded2b4"],
  ["aichat", "AI notes", "#7f6472", "#3b2d35", "#e0b9c8"],
] as const;

const OUTER_INDEXES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const INNER_INDEXES = [10, 11, 12, 13, 14, 15];

function Phone({ lowPower }: { lowPower: boolean }) {
  const screen = useMemo(makeScreenTexture, []);

  return (
    <group>
      <RoundedBox args={[2.25, 4.6, 0.24]} radius={0.26} smoothness={lowPower ? 3 : 5}>
        {lowPower ? (
          <meshStandardMaterial color="#221f1d" metalness={0.62} roughness={0.34} />
        ) : (
          <meshPhysicalMaterial color="#201d1b" metalness={0.72} roughness={0.25} clearcoat={1} clearcoatRoughness={0.17} />
        )}
      </RoundedBox>
      <mesh position={[0, 0, 0.126]}>
        <planeGeometry args={[2.05, 4.36]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>
      <mesh position={[0, 2.02, 0.132]}>
        <capsuleGeometry args={[0.045, 0.14, 3, 10]} />
        <meshBasicMaterial color="#171514" />
      </mesh>
      <mesh position={[-1.135, 0.1, 0]}>
        <boxGeometry args={[0.035, 0.55, 0.1]} />
        <meshStandardMaterial color="#b98667" metalness={0.56} roughness={0.38} />
      </mesh>
    </group>
  );
}

type DragState = { spin: number; velocity: number; dragging: boolean; lastX: number; lastY: number; tilt: number };

/**
 * Two counter-rotating rings of document cards. Cards always face the camera,
 * so every format name stays readable as it travels around the phone.
 */
function DocumentRings({ animate, lowPower, drag }: { animate: boolean; lowPower: boolean; drag: DragState }) {
  const { camera } = useThree();
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const textures = useMemo(
    () => DOCUMENTS.map(([label, subtitle, top, bottom, accent]) => makeDocumentTexture(label, subtitle, top, bottom, accent)),
    [],
  );

  const outerCount = OUTER_INDEXES.length;
  const innerCount = INNER_INDEXES.length;

  useFrame((state, delta) => {
    const step = Math.min(delta, 1 / 30) * 60;

    if (animate) {
      if (drag.dragging) {
        drag.velocity *= Math.pow(0.86, step);
      } else {
        drag.spin += drag.velocity * step;
        drag.velocity *= Math.pow(0.93, step);
        // Constant idle drift keeps the scene alive without touching the CPU hard.
        drag.spin += 0.0021 * step;
      }
    }

    const time = state.clock.elapsedTime;
    const camQuat = camera.quaternion;

    DOCUMENTS.forEach((_document, index) => {
      const mesh = meshes.current[index];
      if (!mesh) return;

      const outer = index < outerCount;
      const ringIndex = outer ? index : index - outerCount;
      const count = outer ? outerCount : innerCount;
      // The orbit is tilted rather than flat: cards swing in front of the
      // phone near its bottom edge and behind it near the top, so the whole
      // ring stays visible without ever covering the app screen.
      const radiusX = outer ? 3.12 : 2.05;
      const depthSwing = outer ? 2.5 : 1.35;
      const depthCenter = outer ? -0.95 : -4.4;
      const direction = outer ? 1 : -0.62;
      const baseAngle = (ringIndex / count) * Math.PI * 2 + (outer ? 0 : 0.32);
      const angle = baseAngle + drag.spin * direction;

      const sinA = Math.sin(angle);
      const x = Math.cos(angle) * radiusX;
      const z = sinA * depthSwing + depthCenter;
      // Front of the swing sits low, back of the swing sits high.
      const orbitY = -sinA * (outer ? 1.42 : 0.85);
      const bob = animate ? Math.sin(time * 0.62 + index * 1.7) * (lowPower ? 0.06 : 0.09) : 0;
      const jitter = Math.sin(index * 2.55) * (outer ? 0.34 : 0.22);

      mesh.position.set(x, orbitY + jitter + bob, z);

      // Billboard toward the camera, with a small lean so it still feels 3D.
      mesh.quaternion.copy(camQuat);
      mesh.rotateY(Math.cos(angle) * 0.22);
      mesh.rotateX(Math.sin(angle) * 0.1);

      // Front cards read strongest; the ones behind the phone recede.
      const front = (sinA + 1) / 2;
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.opacity = outer ? 0.5 + front * 0.5 : 0.18 + front * 0.3;
      const scale = (outer ? 1 : 0.8) * (0.9 + front * 0.12);
      mesh.scale.setScalar(scale);
      mesh.visible = !lowPower || outer || front > 0.12;
    });
  });

  return (
    <group>
      {DOCUMENTS.map(([label], index) => (
        <mesh key={label} ref={(node) => { meshes.current[index] = node; }}>
          <planeGeometry args={[0.78, 1.04]} />
          <meshBasicMaterial
            map={textures[index]}
            transparent
            opacity={0}
            depthWrite={false}
            alphaTest={0.02}
            side={THREE.DoubleSide}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Thin orbit lines plus a bright traveller, so the ring visibly moves. */
function OrbitRings({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null!);
  const traveller = useRef<THREE.Mesh>(null!);

  useFrame((state, delta) => {
    if (!animate || !group.current) return;
    group.current.rotation.y += delta * 0.07;
    if (traveller.current) {
      const t = state.clock.elapsedTime * 0.42;
      traveller.current.position.set(Math.cos(t) * 2.86, 0, Math.sin(t) * 2.7);
    }
  });

  return (
    <group ref={group} position={[0, 0, -3.2]} rotation={[Math.PI / 2.35, 0, 0]}>
      <mesh>
        <torusGeometry args={[2.86, 0.007, 6, lowseg()]} />
        <meshBasicMaterial color="#d5b391" transparent opacity={0.34} />
      </mesh>
      <mesh rotation={[0, 0, 0.9]}>
        <torusGeometry args={[3.42, 0.005, 6, lowseg()]} />
        <meshBasicMaterial color="#a9c3b5" transparent opacity={0.2} />
      </mesh>
      <mesh ref={traveller}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color="#f0d3ae" transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

function lowseg() {
  return typeof window !== "undefined" && window.innerWidth < 1024 ? 72 : 150;
}

function Dust({ count, animate }: { count: number; animate: boolean }) {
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
      <pointsMaterial size={0.03} color="#e4c4a0" transparent opacity={0.52} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** Keeps the phone nicely framed on portrait screens instead of shrinking. */
function ResponsiveCamera() {
  const { camera, size } = useThree();

  useEffect(() => {
    const aspect = size.width / Math.max(size.height, 1);
    const z = aspect < 0.82 ? 8.55 : aspect < 1.15 ? 9.05 : 9.55;
    camera.position.z = z;
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  return null;
}

function SceneRig({ animate, drag, lowPower }: { animate: boolean; drag: DragState; lowPower: boolean }) {
  const { camera, pointer } = useThree();
  const model = useRef<THREE.Group>(null!);

  useFrame((state) => {
    if (animate) {
      camera.position.x += ((pointer.x * 0.5) - camera.position.x) * 0.04;
      camera.position.y += ((pointer.y * 0.32 + 0.2) - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
    }

    if (!model.current) return;
    const scroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    const time = state.clock.elapsedTime;

    if (animate) {
      model.current.rotation.y = -0.28 + Math.sin(time * 0.24) * 0.14 + scroll * 0.34 + drag.velocity * 2.2;
      model.current.rotation.x = Math.sin(time * 0.42) * 0.035 + drag.tilt * 0.12;
      model.current.position.y = Math.sin(time * 0.8) * 0.06 - scroll * 0.45;
    }
  });

  return (
    <group ref={model} rotation={[0, -0.28, 0]}>
      <Phone lowPower={lowPower} />
    </group>
  );
}

export default function Scene3D() {
  const reducedMotion = useReducedMotion();
  const lowPower = useLowPowerDevice();
  const animate = !reducedMotion;

  const wrapRef = useRef<HTMLDivElement>(null);
  const [hintVisible, setHintVisible] = useState(true);
  const [inView, setInView] = useState(true);
  const [documentHidden, setDocumentHidden] = useState(false);

  const drag = useMemo<DragState>(
    () => ({ spin: 0, velocity: 0, dragging: false, lastX: 0, lastY: 0, tilt: 0 }),
    [],
  );

  // Drag to spin: horizontal drags rotate the rings, vertical drags still
  // scroll the page thanks to `touch-action: pan-y` on the canvas.
  useEffect(() => {
    const element = wrapRef.current;
    if (!element) return;

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      drag.dragging = true;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      drag.velocity = 0;
      setHintVisible(false);
      element.setPointerCapture?.(event.pointerId);
    };

    const onMove = (event: PointerEvent) => {
      if (!drag.dragging) return;
      const dx = event.clientX - drag.lastX;
      const dy = event.clientY - drag.lastY;
      drag.lastX = event.clientX;
      drag.lastY = event.clientY;
      drag.spin += dx * 0.0055;
      drag.velocity = dx * 0.0016;
      drag.tilt = THREE.MathUtils.clamp(drag.tilt + dy * 0.0009, -0.5, 0.5);
    };

    const onUp = () => {
      drag.dragging = false;
      drag.tilt *= 0.4;
    };

    element.addEventListener("pointerdown", onDown);
    element.addEventListener("pointermove", onMove);
    element.addEventListener("pointerup", onUp);
    element.addEventListener("pointercancel", onUp);
    element.addEventListener("pointerleave", onUp);

    return () => {
      element.removeEventListener("pointerdown", onDown);
      element.removeEventListener("pointermove", onMove);
      element.removeEventListener("pointerup", onUp);
      element.removeEventListener("pointercancel", onUp);
      element.removeEventListener("pointerleave", onUp);
    };
  }, [drag]);

  // Stop rendering while the hero is scrolled away or the tab is hidden.
  useEffect(() => {
    const element = wrapRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "120px" },
    );
    observer.observe(element);

    const onVisibility = () => setDocumentHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const frameloop = reducedMotion ? "demand" : inView && !documentHidden ? "always" : "never";

  return (
    <div className="scene-stage" ref={wrapRef}>
      <Canvas
        camera={{ position: [0, 0.35, 9.55], fov: 44 }}
        dpr={lowPower ? 1 : [1, 1.75]}
        frameloop={frameloop}
        gl={{
          antialias: !lowPower,
          alpha: true,
          powerPreference: lowPower ? "default" : "high-performance",
          stencil: false,
        }}
        performance={{ min: lowPower ? 0.5 : 0.65 }}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <ResponsiveCamera />
        <ambientLight intensity={lowPower ? 0.86 : 0.72} />
        <directionalLight position={[4, 6, 5]} intensity={lowPower ? 1.7 : 2} color="#fff2df" />
        {!lowPower && <pointLight position={[-5, -2, 3]} intensity={18} color="#b98667" />}
        <pointLight position={[5, -3, -2]} intensity={lowPower ? 8 : 12} color="#91b8a9" />
        <SceneRig animate={animate} drag={drag} lowPower={lowPower} />
        <DocumentRings animate={animate} lowPower={lowPower} drag={drag} />
        <OrbitRings animate={animate} />
        {!lowPower && <Dust count={220} animate={animate} />}
      </Canvas>

      <span className={`scene-drag-hint${hintVisible ? "" : " is-hidden"}`} aria-hidden={!hintVisible}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12a8 8 0 0 1 13.7-5.7M20 12a8 8 0 0 1-13.7 5.7" />
          <path d="M17.7 2.5v3.8h-3.8M6.3 21.5v-3.8h3.8" />
        </svg>
        Drag to explore
      </span>
    </div>
  );
}
