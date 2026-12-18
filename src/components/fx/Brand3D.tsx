"use client";

/**
 * Monograma y letras V·A·N·T·É en 3D que acompañan el scroll del inicio.
 * La geometría sale de los contornos del logo original (vanteShapes.ts), extruidos con un bisel fino.
 * Bajás → cada pieza viaja del hero a su carril en el borde y gira; subís → todo regresa (ligado al scroll, no al tiempo).
 * Liviano: 6 mallas de pocos vértices, una luz con sombra, entorno procedural (no descarga HDRs).
 */

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { VANTE_SHAPES, type Poly } from "./vanteShapes";

type Glyph = keyof typeof VANTE_SHAPES;

type Piece = {
  glyph: Glyph;
  /** alto en unidades de escena (en el hero) */
  size: number;
  color: string;
  roughness: number;
  metalness?: number;
  clearcoat?: number;
  /** posición en el hero: escritorio y teléfono */
  base: [number, number, number];
  baseNarrow: [number, number, number];
  /** borde al que viaja al bajar (-1 izquierda, 1 derecha) y altura de su carril */
  side: -1 | 1;
  lane: number;
  /** cuánto sube con el scroll (parallax): más cerca = más rápido */
  travel: number;
  /** inclinación de reposo (rad) */
  tilt: number;
  phase: number;
};

/* Colores = tokens de la paleta 10-5-5 */
const PIECES: Piece[] = [
  { glyph: "monogram", size: 1.85, color: "#151515", roughness: 0.16, metalness: 0.15, clearcoat: 1, base: [3.45, 0.2, -0.4], baseNarrow: [1.05, -2.55, -0.6], side: 1, lane: 0.4, travel: 8, tilt: -0.12, phase: 0 },
  { glyph: "V", size: 0.95, color: "#d1c2a8", roughness: 0.38, clearcoat: 0.7, base: [-3.75, 1.45, 0.1], baseNarrow: [-1.2, 2.35, 0], side: -1, lane: 2.4, travel: 12, tilt: 0.18, phase: 1.1 },
  { glyph: "A", size: 0.78, color: "#f8f7f2", roughness: 0.22, clearcoat: 1, base: [-3.35, -1.45, 0.7], baseNarrow: [-1.25, -1.85, 0.4], side: -1, lane: -1.1, travel: 14, tilt: -0.22, phase: 2.3 },
  { glyph: "N", size: 0.58, color: "#5a5e3d", roughness: 0.45, clearcoat: 0.4, base: [2.55, -2.05, 1.1], baseNarrow: [1.25, 2.3, 0.6], side: 1, lane: -2.6, travel: 15, tilt: 0.25, phase: 3.4 },
  { glyph: "T", size: 0.46, color: "#151515", roughness: 0.14, metalness: 0.1, clearcoat: 1, base: [-2.05, -2.55, 1.5], baseNarrow: [-0.35, -3.0, 1.2], side: -1, lane: -3.6, travel: 17, tilt: 0.3, phase: 4.6 },
  { glyph: "É", size: 0.62, color: "#b3a283", roughness: 0.3, clearcoat: 0.8, base: [2.2, 1.75, 0.6], baseNarrow: [0.2, 2.5, -0.2], side: 1, lane: 3.2, travel: 13, tilt: -0.16, phase: 5.5 },
];

/** Contornos normalizados → geometría extruida centrada (alto 1). */
function buildGeometry(polys: Poly[]) {
  const shapes = polys.map((p) => {
    const s = new THREE.Shape(p.outer.map(([x, y]) => new THREE.Vector2(x, y)));
    s.holes = p.holes.map((h) => new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))));
    return s;
  });
  const depth = 0.16;
  const g = new THREE.ExtrudeGeometry(shapes, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.014,
    bevelSegments: 3,
    curveSegments: 1,
  });
  g.center();
  g.computeVertexNormals();
  g.computeBoundingBox();
  const width = g.boundingBox ? g.boundingBox.max.x - g.boundingBox.min.x : 1;
  return { geometry: g, width };
}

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

  const geos = useMemo(() => PIECES.map((p) => buildGeometry(VANTE_SHAPES[p.glyph])), []);
  useEffect(() => () => geos.forEach((g) => g.geometry.dispose()), [geos]);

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
    const edgeScale = narrow ? 0.5 : 0.62;

    PIECES.forEach((b, i) => {
      const m = refs.current[i];
      if (!m) return;
      const base = narrow ? b.baseNarrow : b.base;
      const s = b.size * (narrow ? 0.62 : 1);

      // Posición en el hero
      const hx = base[0];
      const hy = base[1] + p * 2;
      const hz = base[2];

      // Carril en el borde: asoma algo más de la mitad, sin entrar al área del contenido
      const ez = b.base[2] - 1.2;
      const halfW = Math.tan(halfFov) * (camera.position.z - ez) * aspect;
      const w = geos[i].width * s * edgeScale;
      const ex = b.side * (halfW - w * 0.08) + Math.sin(p * Math.PI * 4 + b.phase) * 0.1 * b.side;
      const span = 11;
      let ey = b.lane - p * b.travel;
      ey = ((((ey + span / 2) % span) + span) % span) - span / 2;

      const x = THREE.MathUtils.lerp(hx, ex, leave);
      const y = THREE.MathUtils.lerp(hy, ey, leave) + Math.sin(t * 0.55 + b.phase) * 0.05;
      const z = THREE.MathUtils.lerp(hz, ez, leave);
      m.position.set(x, y, z);
      m.scale.setScalar(s * THREE.MathUtils.lerp(1, edgeScale, leave));

      if (b.glyph === "monogram") {
        // El monograma da vueltas completas a lo largo de la página
        m.rotation.y = p * Math.PI * 2 + Math.sin(t * 0.3) * 0.06 + pointer.current.x * 0.15;
        m.rotation.x = -0.08 + Math.sin(p * Math.PI * 3) * 0.18 + pointer.current.y * 0.08;
        m.rotation.z = 0;
      } else {
        // Las letras se mecen: siempre legibles, mostrando el canto al girar
        m.rotation.y = Math.sin(p * Math.PI * 3 + b.phase) * 0.75 + Math.sin(t * 0.4 + b.phase) * 0.05 + pointer.current.x * 0.2;
        m.rotation.x = Math.sin(p * Math.PI * 2 + b.phase) * 0.3 + pointer.current.y * 0.1;
        m.rotation.z = b.tilt + Math.sin(p * Math.PI * 2.5 + b.phase) * 0.15;
      }
    });
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight
        position={[-5, 7, 8]}
        intensity={2.2}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-bias={-0.0006}
        shadow-normalBias={0.02}
      />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.4} position={[-4, 4, 6]} scale={[6, 4, 1]} color="#f8f7f2" />
        <Lightformer form="rect" intensity={1.2} position={[5, -2, 4]} scale={[4, 6, 1]} color="#e3d8c5" />
        <Lightformer form="rect" intensity={0.9} position={[0, 6, -4]} scale={[8, 2, 1]} color="#f2ece1" />
      </Environment>

      {PIECES.map((b, i) => (
        <mesh key={b.glyph} ref={(el) => void (refs.current[i] = el)} geometry={geos[i].geometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={b.color}
            roughness={b.roughness}
            metalness={b.metalness ?? 0}
            clearcoat={b.clearcoat ?? 0}
            clearcoatRoughness={0.2}
            sheen={0.3}
            sheenColor="#f2ece1"
          />
        </mesh>
      ))}
    </>
  );
}

export default function Brand3D() {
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
