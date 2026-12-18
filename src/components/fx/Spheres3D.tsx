"use client";

/**
 * Esferas 3D que acompañan el scroll del inicio.
 * Bajás → la cámara avanza y las esferas se desplazan; subís → todo regresa (está ligado al scroll, no al tiempo).
 * Liviano: 6 objetos, una luz con sombra suave, entorno procedural (no descarga HDRs).
 */

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

type Body = {
  kind: "sphere" | "ring";
  radius: number;
  color: string;
  roughness: number;
  metalness?: number;
  clearcoat?: number;
  base: [number, number, number];
  /** borde al que viaja al bajar (-1 izquierda, 1 derecha) y altura de su carril */
  side: -1 | 1;
  lane: number;
  /** cuánto sube con el scroll (parallax): más cerca = más rápido */
  travel: number;
  phase: number;
};

/* Colores = tokens de la paleta 10-5-5.
   `base` = posición en el hero (alrededor del título). Al bajar, cada objeto viaja a su carril en el borde
   (`side`), se achica y sigue flotando con el scroll sin tapar el contenido. Al subir, regresa al hero. */
const BODIES: Body[] = [
  { kind: "sphere", radius: 1.35, color: "#d1c2a8", roughness: 0.42, clearcoat: 0.6, base: [3.7, 0.9, -0.6], side: 1, lane: 0.6, travel: 9, phase: 0 },
  { kind: "sphere", radius: 0.82, color: "#f8f7f2", roughness: 0.18, clearcoat: 1, base: [-3.5, -0.9, 0.2], side: -1, lane: -1.4, travel: 12, phase: 1.7 },
  { kind: "sphere", radius: 0.46, color: "#151515", roughness: 0.12, metalness: 0.1, clearcoat: 1, base: [2.7, -1.75, 1.2], side: 1, lane: -2.3, travel: 15, phase: 3.1 },
  { kind: "sphere", radius: 0.34, color: "#5a5e3d", roughness: 0.5, clearcoat: 0.3, base: [-2.6, 1.55, 0.9], side: -1, lane: 2.1, travel: 14, phase: 4.4 },
  { kind: "sphere", radius: 0.22, color: "#b3a283", roughness: 0.3, clearcoat: 0.8, base: [-1.9, -2.25, 1.6], side: 1, lane: 3.4, travel: 18, phase: 5.2 },
  { kind: "ring", radius: 0.95, color: "#232220", roughness: 0.25, metalness: 0.2, clearcoat: 1, base: [-4.1, -2.4, -1.2], side: -1, lane: -3.2, travel: 10, phase: 2.4 },
];

/** Progreso de scroll de toda la página (0 → 1), leído sin re-render. */
function useScrollProgress() {
  const p = useRef(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      p.current = max > 0 ? window.scrollY / max : 0;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return p;
}

function Scene({ reduced }: { reduced: boolean }) {
  const progress = useScrollProgress();
  const smooth = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const { camera, size } = useThree();
  const narrow = size.width < 768;

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    const target = reduced ? 0 : progress.current;
    smooth.current = THREE.MathUtils.damp(smooth.current, target, 4.5, dt);
    const p = smooth.current;
    const t = reduced ? 0 : state.clock.elapsedTime;

    // Salida del hero: 0 arriba → 1 después de una pantalla de scroll
    const leave = THREE.MathUtils.smoothstep(reduced ? 0 : window.scrollY / window.innerHeight, 0.05, 0.95);

    // Cámara: leve avance con el scroll + parallax con el puntero
    camera.position.z = THREE.MathUtils.lerp(narrow ? 11 : 9, narrow ? 10.2 : 8.2, Math.sin(p * Math.PI));
    camera.position.x = THREE.MathUtils.damp(camera.position.x, pointer.current.x * 0.3, 2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, -pointer.current.y * 0.2, 2, dt);
    camera.lookAt(0, 0, 0);

    const aspect = size.width / size.height;
    const halfFov = THREE.MathUtils.degToRad((camera as THREE.PerspectiveCamera).fov / 2);
    const edgeScale = narrow ? 0.42 : 0.6;

    BODIES.forEach((b, i) => {
      const m = refs.current[i];
      if (!m) return;
      const spread = narrow ? 0.6 : 1;

      // Posición en el hero
      const hx = b.base[0] * spread;
      const hy = b.base[1] * (narrow ? 1.25 : 1) + p * 2;
      const hz = b.base[2];

      // Carril en el borde: apenas asoma (deja libre el área del contenido)
      const ez = b.base[2] - 1.2;
      const halfW = Math.tan(halfFov) * (camera.position.z - ez) * aspect;
      const r = b.radius * edgeScale;
      const ex = b.side * (halfW + r * 0.1) + Math.sin(p * Math.PI * 4 + b.phase) * 0.12 * b.side;
      const span = 11;
      let ey = b.lane - p * b.travel;
      ey = ((((ey + span / 2) % span) + span) % span) - span / 2;

      const x = THREE.MathUtils.lerp(hx, ex, leave);
      const y = THREE.MathUtils.lerp(hy, ey, leave) + Math.sin(t * 0.5 + b.phase) * 0.06;
      const z = THREE.MathUtils.lerp(hz, ez, leave);
      m.position.set(x, y, z);
      m.scale.setScalar(THREE.MathUtils.lerp(1, edgeScale, leave));
      m.rotation.x = p * Math.PI * 2 + b.phase;
      m.rotation.y = p * Math.PI * 3 + t * 0.05;
      if (b.kind === "ring") m.rotation.z = p * Math.PI * 1.2;
    });
  });

  const seg = narrow ? 48 : 96;

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight
        position={[-5, 7, 8]}
        intensity={2.1}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-bias={-0.0004}
        shadow-radius={8}
      />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.2} position={[-4, 4, 6]} scale={[6, 4, 1]} color="#f8f7f2" />
        <Lightformer form="rect" intensity={1.1} position={[5, -2, 4]} scale={[4, 6, 1]} color="#e3d8c5" />
        <Lightformer form="ring" intensity={0.8} position={[0, 6, -4]} scale={4} color="#f2ece1" />
      </Environment>

      {BODIES.map((b, i) => (
        <mesh key={i} ref={(el) => void (refs.current[i] = el)} castShadow receiveShadow position={b.base}>
          {b.kind === "sphere" ? <sphereGeometry args={[b.radius, seg, seg]} /> : <torusGeometry args={[b.radius, 0.045, 24, 160]} />}
          <meshPhysicalMaterial
            color={b.color}
            roughness={b.roughness}
            metalness={b.metalness ?? 0}
            clearcoat={b.clearcoat ?? 0}
            clearcoatRoughness={0.25}
            sheen={0.4}
            sheenColor="#f2ece1"
          />
        </mesh>
      ))}

    </>
  );
}

export default function Spheres3D() {
  const reduced = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 9], fov: 35 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Scene reduced={reduced} />
    </Canvas>
  );
}
