import { Component, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { Physics, RigidBody, CuboidCollider } from "@react-three/rapier";
import * as THREE from "three";

/**
 * Draws the icon centered on a plain white square. Pure drawImage,
 * no pixel reading — this can never throw a canvas security error,
 * so it's always safe to run synchronously once the image is ready.
 */
function drawBaseTexture(img) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  const iw = img.naturalWidth || img.width || 1;
  const ih = img.naturalHeight || img.height || 1;
  const box = size * 0.62;
  const scale = Math.min(box / iw, box / ih);
  const w = iw * scale;
  const h = ih * scale;
  ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Flood-fills inward from the 4 corners, turning any pixel close in
 * color to the corner (the icon's own solid background) transparent.
 * Skips entirely if the corner is already transparent (a normal PNG
 * with no baked-in background) so it never eats dark-colored glyphs
 * like the HTML/Express wordmarks. Wrapped by the caller in a
 * try/catch and never blocks the icon from showing.
 */
function stripBackground(img, tolerance = 42) {
  const w = img.naturalWidth || img.width || 0;
  const h = img.naturalHeight || img.height || 0;
  if (!w || !h) return null;

  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d");
  ctx.drawImage(img, 0, 0, w, h);

  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;
  const idx = (x, y) => (y * w + x) * 4;

  const corner = idx(0, 0);
  if (data[corner + 3] < 10) return null; // already transparent, nothing to strip

  const bg = [data[corner], data[corner + 1], data[corner + 2]];
  const visited = new Uint8Array(w * h);
  const stack = [
    [0, 0],
    [w - 1, 0],
    [0, h - 1],
    [w - 1, h - 1],
  ];

  while (stack.length) {
    const [x, y] = stack.pop();
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const v = y * w + x;
    if (visited[v]) continue;
    visited[v] = 1;

    const i = idx(x, y);
    if (data[i + 3] === 0) continue;
    const dr = data[i] - bg[0];
    const dg = data[i + 1] - bg[1];
    const db = data[i + 2] - bg[2];
    if (Math.sqrt(dr * dr + dg * dg + db * db) > tolerance) continue;

    data[i + 3] = 0;
    stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }

  let remaining = 0;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] > 10) remaining++;
  }
  if (remaining < w * h * 0.015) return null; // stripped too much, bail out

  ctx.putImageData(imageData, 0, 0);

  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const outCtx = canvas.getContext("2d");
  outCtx.fillStyle = "#ffffff";
  outCtx.fillRect(0, 0, size, size);

  const box = size * 0.9;
  const scale = Math.min(box / w, box / h);
  const dw = w * scale;
  const dh = h * scale;
  outCtx.drawImage(off, (size - dw) / 2, (size - dh) / 2, dw, dh);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function lighten(hex, amount) {
  const c = new THREE.Color(hex);
  c.lerp(new THREE.Color("#ffffff"), amount);
  return `#${c.getHexString()}`;
}

function drawBadgeTexture(img, accent) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, size, size);

  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.34;
  const grad = ctx.createRadialGradient(
    cx - r * 0.3,
    cy - r * 0.3,
    r * 0.1,
    cx,
    cy,
    r
  );
  grad.addColorStop(0, lighten(accent, 0.25));
  grad.addColorStop(1, accent);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();

  const iw = img.naturalWidth || img.width || 1;
  const ih = img.naturalHeight || img.height || 1;
  const box = r * 1.3;
  const scale = Math.min(box / iw, box / ih);
  const w = iw * scale;
  const h = ih * scale;
  ctx.drawImage(img, cx - w / 2, cy - h / 2, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

const BRAND_COLORS = {
  html: "#E44D26",
  css: "#264DE4",
  tailwind: "#38BDF8",
  javascript: "#F0DB4F",
  react: "#20232A",
  nodejs: "#83CD29",
  express: "#F4F4F5",
  mongodb: "#4DB33D",
  java: "#F89820",
  python: "#3776AB",
  git: "#F1502F",
  github: "#F4F4F5",
  docker: "#2496ED",
  firebase: "#FFCA28",
  vscode: "#007ACC",
  cleark: "#6C47FF",
  sql: "#00618A",
  mysql: "#00618A",
};
const NEEDS_BADGE = ["html", "express", "github"];

/**
 * Loads the icon via drei's useTexture (the proven-reliable path).
 * Each box gets its OWN Suspense boundary (see Scene below) instead
 * of one shared boundary around the whole list — that was the real
 * cause of the multi-second wait: one shared Suspense makes every
 * single box wait for the slowest of all 14 images before ANY of
 * them can render. With independent boundaries, each box appears
 * the instant its own (small, local) icon is ready.
 */
function useIconTexture(src, iconKey) {
  const rawTexture = useTexture(src);
  const [texture, setTexture] = useState(() => drawBaseTexture(rawTexture.image));

  useEffect(() => {
    let cancelled = false;
    try {
      const upgraded = stripBackground(rawTexture.image);
      if (upgraded && !cancelled) {
        setTexture(upgraded);
        return;
      }
      if (!cancelled && NEEDS_BADGE.includes(iconKey)) {
        setTexture(drawBadgeTexture(rawTexture.image, BRAND_COLORS[iconKey] || "#8A8F98"));
      }
    } catch (err) {
      console.warn("SkillBox: texture upgrade skipped for", iconKey, err);
    }
    return () => {
      cancelled = true;
    };
  }, [rawTexture, iconKey]);

  return texture;
}

/**
 * One physics-driven cube with a skill icon sticker on every face.
 * Stays weightless at its spawn point until `released` flips true
 * (the instant the section scrolls into view), then gravity kicks
 * in and it drops into the pile. ~1s after release its landed spot
 * is captured as `home` — a spring then holds it there, and cursor
 * proximity knocks it away in a little zigzag until you move off.
 */
function SkillBox({ icon, iconKey, size, spawn, cursorRef, pointerActiveRef, released }) {
  const texture = useIconTexture(icon, iconKey);
  const rigidRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const half = size / 2;
  const seed = useMemo(() => Math.random() * Math.PI * 2, []);
  const homeRef = useRef(null);
  const releasedAtRef = useRef(null);

  useEffect(() => {
    if (!released) return;
    releasedAtRef.current = performance.now();
    const t = setTimeout(() => {
      const body = rigidRef.current;
      if (!body) return;
      const p = body.translation();
      homeRef.current = new THREE.Vector3(p.x, p.y, p.z);
    }, 950 + Math.random() * 250);
    return () => clearTimeout(t);
  }, [released]);

  useFrame((state) => {
    const body = rigidRef.current;
    if (!body || !released) return;

    const home = homeRef.current;
    if (!home) return; // still in free fall — let gravity do its thing

    const pos = body.translation();
    const vel = body.linvel();

    const springK = 7;
    const damping = 3.2;
    let fx = (home.x - pos.x) * springK - vel.x * damping;
    let fy = (home.y - pos.y) * springK - vel.y * damping;
    let fz = (home.z - pos.z) * springK - vel.z * damping;

    if (pointerActiveRef.current) {
      const c = cursorRef.current;
      const dx = pos.x - c.x;
      const dy = pos.y - c.y;
      const dz = pos.z - c.z;
      const distSq = dx * dx + dy * dy + dz * dz;
      const radius = 3.4;

      if (distSq < radius * radius) {
        const dist = Math.max(Math.sqrt(distSq), 0.001);
        const push = (1 - dist / radius) * 70;
        const t = state.clock.getElapsedTime();
        const zigzag = Math.sin(t * 9 + seed) * 24;

        fx += (dx / dist) * push - dz * 0.4 * zigzag * 0.06;
        fy += (dy / dist) * push + 7;
        fz += (dz / dist) * push + dx * 0.4 * zigzag * 0.06;
      }
    }

    body.resetForces(true);
    body.addForce({ x: fx, y: fy, z: fz }, true);
  });

  return (
    <RigidBody
      ref={rigidRef}
      colliders={false}
      restitution={0.3}
      friction={0.7}
      linearDamping={0.6}
      angularDamping={0.75}
      gravityScale={released ? 1 : 0}
      position={spawn}
    >
      <CuboidCollider args={[half, half, half]} />
      <mesh
        castShadow
        receiveShadow
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[size, size, size]} />
        <meshPhysicalMaterial
          map={texture}
          roughness={0.18}
          metalness={0.02}
          clearcoat={1}
          clearcoatRoughness={hovered ? 0.04 : 0.12}
          transmission={0}
          color="#ffffff"
          reflectivity={0.85}
          envMapIntensity={1.1}
        />
      </mesh>
    </RigidBody>
  );
}

/**
 * Keeps a shared world-space cursor point updated every frame by
 * raycasting the pointer onto a fixed-depth plane. Pure ref writes,
 * no React state, so it doesn't cause re-renders.
 */
function CursorField({ cursorRef, pointerActiveRef }) {
  const { camera, pointer } = useThree();
  const plane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0),
    []
  );
  const raycaster = useMemo(() => new THREE.Raycaster(), []);

  useFrame(() => {
    if (!pointerActiveRef.current) return;
    raycaster.setFromCamera(pointer, camera);
    raycaster.ray.intersectPlane(plane, cursorRef.current);
  });

  return null;
}

function Floor() {
  return (
    <RigidBody type="fixed" position={[0, -3.4, 0]}>
      <CuboidCollider args={[20, 0.5, 8]} />
    </RigidBody>
  );
}

function Walls() {
  return (
    <>
      <RigidBody type="fixed" position={[-4.6, 0, 0]}>
        <CuboidCollider args={[0.5, 12, 8]} />
      </RigidBody>
      <RigidBody type="fixed" position={[4.6, 0, 0]}>
        <CuboidCollider args={[0.5, 12, 8]} />
      </RigidBody>
      <RigidBody type="fixed" position={[0, 0, -1.8]}>
        <CuboidCollider args={[20, 12, 0.5]} />
      </RigidBody>
      <RigidBody type="fixed" position={[0, 0, 1.8]}>
        <CuboidCollider args={[20, 12, 0.5]} />
      </RigidBody>
    </>
  );
}

/**
 * 5-column drop layout. Boxes sit weightless at their spawn point
 * (gravityScale 0) until `released` flips true, at which point
 * gravity takes over and they fall into the pile.
 */
function Scene({ skills, iconImages, boxSize, cursorRef, pointerActiveRef, released }) {
  const columns = 5;

  const layout = useMemo(() => {
    return skills.map((skill, i) => {
      const col = i % columns;
      const row = Math.floor(i / columns);
      return {
        ...skill,
        spawn: [
          (col - (columns - 1) / 2) * (boxSize + 0.35) +
            (Math.random() - 0.5) * 0.25,
          2.6 + row * (boxSize + 0.6) + Math.random() * 0.3,
          (Math.random() - 0.5) * 0.5,
        ],
      };
    });
  }, [skills, boxSize]);

  return (
    <>
      <Floor />
      <Walls />
      <CursorField cursorRef={cursorRef} pointerActiveRef={pointerActiveRef} />
      {layout.map((skill) => (
        <Suspense key={skill.name} fallback={null}>
          <SkillBox
            icon={iconImages[skill.icon]}
            iconKey={skill.icon}
            size={boxSize}
            spawn={skill.spawn}
            cursorRef={cursorRef}
            pointerActiveRef={pointerActiveRef}
            released={released}
          />
        </Suspense>
      ))}
    </>
  );
}

/**
 * Prevents a runtime error anywhere in the 3D scene from taking
 * down the rest of the page.
 */
class ClusterErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error, info) {
    console.error("SkillBallCluster crashed:", error, info);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-[520px] md:h-[640px] flex items-center justify-center text-white/50 text-sm font-mono">
          Couldn't load the 3D skills view — check the console for details.
        </div>
      );
    }
    return this.props.children;
  }
}

export default function SkillBallCluster({ skills, iconImages }) {
  const boxSize = 1.55;
  const cursorRef = useRef(new THREE.Vector3(9999, 9999, 9999));
  const pointerActiveRef = useRef(false);
  const containerRef = useRef(null);
  const [released, setReleased] = useState(false);

  // The Canvas/Physics/WASM mount immediately (below) so everything
  // is already loaded and ready by the time you scroll down — no
  // waiting. This observer only flips the `released` flag the
  // instant the section enters view, which is what actually starts
  // the fall (gravityScale switches from 0 to 1 on every box).
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setReleased(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15, rootMargin: "200px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <ClusterErrorBoundary>
      <div
        ref={containerRef}
        className="w-full h-[520px] md:h-[640px]"
        onPointerMove={() => {
          pointerActiveRef.current = true;
        }}
        onPointerLeave={() => {
          pointerActiveRef.current = false;
        }}
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.5, 15], fov: 46 }}
          gl={{ antialias: true, alpha: true }}
        >
          <ambientLight intensity={0.7} />
          <directionalLight
            position={[4, 8, 6]}
            intensity={1.5}
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <pointLight position={[-6, 2, 4]} intensity={0.6} color="#c4b5fd" />
          <pointLight position={[6, -2, 4]} intensity={0.5} color="#5EEAD4" />
          <pointLight position={[0, -4, 6]} intensity={0.35} color="#f9a8d4" />

          <Physics gravity={[0, -18, 0]}>
            <Scene
              skills={skills}
              iconImages={iconImages}
              boxSize={boxSize}
              cursorRef={cursorRef}
              pointerActiveRef={pointerActiveRef}
              released={released}
            />
          </Physics>
        </Canvas>
      </div>
    </ClusterErrorBoundary>
  );
}
