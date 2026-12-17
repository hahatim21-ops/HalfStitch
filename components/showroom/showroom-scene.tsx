"use client";

/**
 * The 3D virtual store. Lazy-loaded (never rendered on the server).
 * A cool grey studio, chrome racks with teardrop feet, giant faded words behind each rack,
 * garments as textured planes that sway on their hangers. Hover pulls a piece forward with a
 * yellow label; click lifts it into the shared detail modal. Switching racks dollies the camera
 * and drives a directional motion blur on the canvas wrapper.
 */

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Environment, Html, Lightformer, MeshReflectorMaterial } from "@react-three/drei";
import { EffectComposer, Vignette, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import { collections, productsByCollection, type Product } from "@/content/products";
import { useStudio } from "@/components/providers/studio-provider";
import { garmentDataUrl } from "@/lib/garment-svg";

export const RACK_GAP = 14;
const WALL = "#b7bcc2";
const RAIL_Y = 3.05;

/* ───────── helpers ───────── */
function useWordTexture(words: [string, string]) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 2048;
    c.height = 1024;
    const ctx = c.getContext("2d")!;
    const family = getComputedStyle(document.body).getPropertyValue("--font-anton").trim() || "Impact";
    ctx.fillStyle = "rgba(78,84,92,0.16)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `420px ${family}, Impact, sans-serif`;
    ctx.fillText(`${words[0]} /`, 1024, 290);
    ctx.fillText(words[1], 1024, 730);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }, [words]);
}

function useShaftTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 256;
    const ctx = c.getContext("2d")!;
    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0, "rgba(255,255,255,0.9)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 256);
    const h = ctx.createLinearGradient(0, 0, 64, 0);
    h.addColorStop(0, "rgba(0,0,0,1)");
    h.addColorStop(0.5, "rgba(0,0,0,0)");
    h.addColorStop(1, "rgba(0,0,0,1)");
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = h;
    ctx.fillRect(0, 0, 64, 256);
    return new THREE.CanvasTexture(c);
  }, []);
}

const teardrop = (() => {
  const s = new THREE.Shape();
  s.moveTo(0, 0.85);
  s.bezierCurveTo(0.12, 0.5, 0.3, 0.18, 0.3, 0);
  s.absarc(0, 0, 0.3, 0, Math.PI, true);
  s.bezierCurveTo(-0.3, 0.18, -0.12, 0.5, 0, 0.85);
  return s;
})();

const chrome = new THREE.MeshStandardMaterial({ color: "#e8ebee", metalness: 1, roughness: 0.12 });

/* ───────── rack ───────── */
function Rack({ x, words, items, index, active }: { x: number; words: [string, string]; items: Product[]; index: number; active: boolean }) {
  const wordTex = useWordTexture(words);
  const shaft = useShaftTexture();
  const [hovered, setHovered] = useState<number | null>(null);
  const width = 6;

  useEffect(() => {
    if (!active) setHovered(null);
  }, [active]);

  return (
    <group position={[x, 0, 0]}>
      {/* giant faded words on the wall */}
      <mesh position={[0, 3.05, -2.9]}>
        <planeGeometry args={[12, 6]} />
        <meshBasicMaterial map={wordTex} transparent depthWrite={false} toneMapped={false} />
      </mesh>
      {/* soft light shafts */}
      {[-2.4, 0.4, 2.8].map((sx, i) => (
        <mesh key={i} position={[sx, 4.2, -1.2 + i * 0.3]} rotation={[0, 0, (i - 1) * 0.12]}>
          <planeGeometry args={[1.8, 8]} />
          <meshBasicMaterial map={shaft} transparent opacity={0.09} depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
        </mesh>
      ))}

      {/* chrome rail + uprights + teardrop feet */}
      <mesh position={[0, RAIL_Y, 0]} rotation={[0, 0, Math.PI / 2]} material={chrome}>
        <cylinderGeometry args={[0.035, 0.035, width + 0.3, 24]} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side} position={[(side * (width + 0.3)) / 2, 0, 0]}>
          <mesh position={[0, RAIL_Y / 2, 0]} material={chrome}>
            <cylinderGeometry args={[0.035, 0.035, RAIL_Y, 20]} />
          </mesh>
          <mesh position={[0, RAIL_Y, 0]} material={chrome}>
            <sphereGeometry args={[0.06, 20, 20]} />
          </mesh>
          <mesh position={[0, 0.02, 0.12]} rotation={[-Math.PI / 2, 0, 0]} scale={0.62} material={chrome}>
            <extrudeGeometry args={[teardrop, { depth: 0.04, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 }]} />
          </mesh>
        </group>
      ))}

      {/* garments */}
      {items.map((p, i) => (
        <Garment
          key={p.id}
          product={p}
          x={-width / 2 + 0.62 + (i * (width - 1.24)) / Math.max(1, items.length - 1)}
          i={i + index * 10}
          hovered={hovered === i}
          dimmed={hovered !== null && hovered !== i}
          interactive={active}
          onHover={(h) => setHovered((cur) => (h ? i : cur === i ? null : cur))}
        />
      ))}
    </group>
  );
}

function Garment({
  product,
  x,
  i,
  hovered,
  dimmed,
  interactive,
  onHover,
}: {
  product: Product;
  x: number;
  i: number;
  hovered: boolean;
  dimmed: boolean;
  interactive: boolean;
  onHover: (h: boolean) => void;
}) {
  const url = useMemo(
    () => product.image ?? garmentDataUrl({ kind: product.kind, color: product.color, accent: product.accent, view: "front" }),
    [product],
  );
  const tex = useLoader(THREE.TextureLoader, url);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const pivot = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const { setOpenProduct } = useStudio();
  const gl = useThree((s) => s.gl);
  const W = 1.22;
  const H = 1.46;

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (pivot.current) pivot.current.rotation.z = Math.sin(t * 0.9 + i * 1.3) * 0.025;
    const k = 1 - Math.pow(0.0015, dt);
    if (body.current) {
      const s = hovered ? 1.38 : 1;
      body.current.scale.x += (s - body.current.scale.x) * k;
      body.current.scale.y = body.current.scale.z = body.current.scale.x;
      body.current.position.z += ((hovered ? 0.75 : 0) - body.current.position.z) * k;
      body.current.position.y += ((hovered ? -0.15 : 0) - body.current.position.y) * k;
    }
    if (mat.current) {
      const target = dimmed ? 0.45 : 1;
      const c = mat.current.color;
      const v = c.r + (target - c.r) * k;
      c.setRGB(v, v, v);
    }
  });

  return (
    <group ref={pivot} position={[x, RAIL_Y, 0]}>
      <group ref={body}>
        {/* hook */}
        <mesh position={[0, 0.02, 0]} rotation={[0, Math.PI / 2, 0]} material={chrome}>
          <torusGeometry args={[0.055, 0.008, 8, 20, Math.PI * 1.3]} />
        </mesh>
        <mesh position={[0, -0.1, 0]} material={chrome}>
          <cylinderGeometry args={[0.007, 0.007, 0.2, 8]} />
        </mesh>
        {/* wooden hanger bar */}
        <mesh position={[0, -0.235, 0.01]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.022, W * 0.72, 4, 12]} />
          <meshStandardMaterial color="#b88a5a" roughness={0.55} />
        </mesh>
        <mesh
          position={[0, -0.2 - H / 2 + 0.1, 0]}
          onPointerOver={(e) => {
            if (!interactive) return;
            e.stopPropagation();
            onHover(true);
            (gl.domElement.parentElement?.parentElement as HTMLElement | null)?.setAttribute("data-cursor", "VIEW");
          }}
          onPointerOut={() => {
            onHover(false);
            (gl.domElement.parentElement?.parentElement as HTMLElement | null)?.removeAttribute("data-cursor");
          }}
          onClick={(e) => {
            if (!interactive) return;
            e.stopPropagation();
            setOpenProduct(product);
          }}
        >
          <planeGeometry args={[W, H]} />
          <meshStandardMaterial ref={mat} map={tex} transparent alphaTest={0.08} side={THREE.DoubleSide} roughness={0.85} />
        </mesh>
        {hovered && (
          <Html position={[0, -0.2 - H - 0.02, 0.05]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
            <span className="pill-yellow block whitespace-nowrap shadow">{product.label}</span>
          </Html>
        )}
      </group>
    </group>
  );
}

/* ───────── camera dolly ───────── */
function CameraRig({ index, blurRef }: { index: number; blurRef: React.RefObject<SVGFEGaussianBlurElement | null> }) {
  const { camera, pointer, gl } = useThree();
  const last = useRef(camera.position.x);
  useFrame((_, dt) => {
    const tx = index * RACK_GAP;
    const k = 1 - Math.pow(0.02, dt);
    const dist = Math.abs(tx - camera.position.x);
    camera.position.x += (tx - camera.position.x) * k;
    // dolly back while travelling, push in when settled
    const tz = 9.2 + Math.min(2.8, dist * 0.35);
    camera.position.z += (tz - camera.position.z) * k;
    camera.position.y += (2.0 + pointer.y * 0.12 - camera.position.y) * k;
    camera.lookAt(camera.position.x + pointer.x * 0.25, 2.05, 0);
    const v = Math.abs(camera.position.x - last.current) / Math.max(dt, 1 / 120);
    last.current = camera.position.x;
    const blur = Math.min(18, v * 0.9);
    if (blurRef.current) blurRef.current.setAttribute("stdDeviation", `${blur.toFixed(2)} 0`);
    // only apply the (costly) SVG filter while the camera is actually travelling
    const wrap = gl.domElement.closest<HTMLElement>("[data-blur-target]");
    if (wrap) {
      const want = blur > 0.4 ? "url(#hs-motion-blur)" : "none";
      if (wrap.style.filter !== want) wrap.style.filter = want;
    }
  });
  return null;
}

/* ───────── canvas ───────── */
export default function ShowroomScene({
  index,
  blurRef,
}: {
  index: number;
  blurRef: React.RefObject<SVGFEGaussianBlurElement | null>;
}) {
  const racks = useMemo(() => collections.map((c) => ({ ...c, items: productsByCollection(c.id) })), []);
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 2.0, 9.2], fov: 34, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      flat
    >
      <color attach="background" args={[WALL]} />
      <fog attach="fog" args={[WALL, 11, 30]} />
      <hemisphereLight args={["#ffffff", "#8e949b", 1.5]} />
      <directionalLight position={[2, 9, 6]} intensity={1.6} />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 6, 2]} scale={[12, 2, 1]} rotation-x={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.5} position={[-6, 2, 3]} scale={[2, 6, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={1.5} position={[6, 2, 3]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
        <Lightformer form="ring" intensity={2} position={[0, 3, 8]} scale={3} />
      </Environment>

      {/* back wall + floor */}
      <mesh position={[RACK_GAP, 6, -3]}>
        <planeGeometry args={[80, 14]} />
        <meshStandardMaterial color={WALL} roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[RACK_GAP, 0, 4]}>
        <planeGeometry args={[80, 18]} />
        <MeshReflectorMaterial
          resolution={768}
          blur={[400, 120]}
          mixBlur={1}
          mixStrength={1.4}
          mirror={0.5}
          roughness={0.85}
          depthScale={0.6}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.2}
          color="#a5aab0"
          metalness={0.3}
        />
      </mesh>

      <Suspense fallback={null}>
        {racks.map((r, i) => (
          <Rack key={r.id} x={i * RACK_GAP} words={r.words} items={r.items} index={i} active={i === index} />
        ))}
      </Suspense>

      <CameraRig index={index} blurRef={blurRef} />
      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.92} intensity={0.35} mipmapBlur />
        <Vignette offset={0.25} darkness={0.55} />
      </EffectComposer>
    </Canvas>
  );
}
