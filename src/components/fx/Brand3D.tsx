"use client";

/**
 * Monograma VANTÉ en 3D, centrado en el hero.
 * La geometría sale del contorno del logo original (vanteShapes.ts), extruido con un bisel fino.
 * Gira sobre su eje con el scroll: bajás → da la vuelta, subís → regresa. Con el mouse se inclina apenas.
 */

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { VANTE_SHAPES } from "./vanteShapes";

/** Vueltas completas que da el monograma mientras se recorre una pantalla de scroll. */
const TURNS_PER_SCREEN = 1;

function buildGeometry() {
  const shapes = VANTE_SHAPES.monogram.map((p) => {
    const s = new THREE.Shape(p.outer.map(([x, y]) => new THREE.Vector2(x, y)));
    s.holes = p.holes.map((h) => new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))));
    return s;
  });
  const g = new THREE.ExtrudeGeometry(shapes, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.014,
    bevelSegments: 3,
    curveSegments: 1,
  });
  g.center();
  g.computeVertexNormals();
  return g;
}

function Monogram({ reduced }: { reduced: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const turn = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const geometry = useMemo(buildGeometry, []);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, dt) => {
    const m = mesh.current;
    if (!m) return;
    const target = reduced ? 0 : (window.scrollY / window.innerHeight) * Math.PI * 2 * TURNS_PER_SCREEN;
    turn.current = THREE.MathUtils.damp(turn.current, target, 6, dt);
    const t = reduced ? 0 : state.clock.elapsedTime;
    m.rotation.y = turn.current + pointer.current.x * 0.25;
    m.rotation.x = -0.06 + pointer.current.y * 0.12;
    m.position.y = Math.sin(t * 0.8) * 0.03;
  });

  return (
    <mesh ref={mesh} geometry={geometry} castShadow>
      <meshPhysicalMaterial color="#151515" roughness={0.16} metalness={0.15} clearcoat={1} clearcoatRoughness={0.2} sheen={0.3} sheenColor="#f2ece1" />
    </mesh>
  );
}

export default function Brand3D() {
  const reduced = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 3.1], fov: 30 }} gl={{ antialias: true, alpha: true }} style={{ pointerEvents: "none" }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[-3, 4, 5]} intensity={2.2} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={2.4} position={[-4, 4, 6]} scale={[6, 4, 1]} color="#f8f7f2" />
        <Lightformer form="rect" intensity={1.2} position={[5, -2, 4]} scale={[4, 6, 1]} color="#e3d8c5" />
        <Lightformer form="rect" intensity={0.9} position={[0, 6, -4]} scale={[8, 2, 1]} color="#f2ece1" />
      </Environment>
      <Monogram reduced={reduced} />
    </Canvas>
  );
}
