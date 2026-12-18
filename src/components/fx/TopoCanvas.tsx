"use client";

import { useEffect, useRef } from "react";

/* ─────────── Colores de las curvas ───────────
 * Solo neutros de la paleta 10-5-5 del sitio, como rgba.
 * Valores por defecto = neutros de Mayresa (n-0 / n-300 / n-400). Si la paleta del cliente es otra,
 * reemplazá los tres por los neutros claros equivalentes de ESE sitio. */
const TOPO = {
  major: "rgba(248,247,242,0.95)", // curva gruesa (cada 4.ª)  → neutro más claro
  minorA: "rgba(196,188,175,0.55)", // curvas finas impares      → neutro claro
  minorB: "rgba(155,142,125,0.6)", //  curvas finas pares        → neutro medio
} as const;

/* ─────────── Ruido Perlin 3D con semilla fija (el mapa siempre nace igual: es la "firma") ─────────── */
function makeNoise(seed = 2026) {
  const p = new Uint8Array(512);
  const base = Array.from({ length: 256 }, (_, i) => i);
  let s = seed;
  const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [base[i], base[j]] = [base[j], base[i]];
  }
  for (let i = 0; i < 512; i++) p[i] = base[i & 255];
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a: number, b: number, t: number) => a + t * (b - a);
  const grad = (h: number, x: number, y: number, z: number) => {
    const g = h & 15;
    const u = g < 8 ? x : y;
    const v = g < 4 ? y : g === 12 || g === 14 ? x : z;
    return ((g & 1) === 0 ? u : -u) + ((g & 2) === 0 ? v : -v);
  };
  return (x: number, y: number, z: number) => {
    const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
    x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
    const u = fade(x), v = fade(y), w = fade(z);
    const A = p[X] + Y, AA = p[A] + Z, AB = p[A + 1] + Z, B = p[X + 1] + Y, BA = p[B] + Z, BB = p[B + 1] + Z;
    return lerp(
      lerp(lerp(grad(p[AA], x, y, z), grad(p[BA], x - 1, y, z), u), lerp(grad(p[AB], x, y - 1, z), grad(p[BB], x - 1, y - 1, z), u), v),
      lerp(lerp(grad(p[AA + 1], x, y, z - 1), grad(p[BA + 1], x - 1, y, z - 1), u), lerp(grad(p[AB + 1], x, y - 1, z - 1), grad(p[BB + 1], x - 1, y - 1, z - 1), u), v),
      w,
    );
  };
}

const CELL = 7; // px por celda del campo (más bajo = curvas más suaves)
const LEVELS = 15;
const SPEED = 0.045; // unidades de ruido por segundo: movimiento muy lento

/**
 * Mapa topográfico (curvas de nivel) dibujado en canvas con "marching squares".
 * Solo anima mientras `active` es true; si el usuario pide movimiento reducido, se queda fijo.
 */
export function TopoCanvas({ active, className = "" }: { active: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const tRef = useRef(0);
  const noiseRef = useRef<ReturnType<typeof makeNoise> | null>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (!noiseRef.current) noiseRef.current = makeNoise();
    const noise = noiseRef.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let last = performance.now();

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const cols = Math.ceil(w / CELL) + 1, rows = Math.ceil(h / CELL) + 1;
      const t = tRef.current;
      const f = new Float32Array(cols * rows);
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = (i * CELL) / 230, y = (j * CELL) / 230;
          f[j * cols + i] = noise(x, y, t) + 0.45 * noise(x * 2.1 + 7.3, y * 2.1 + 1.7, t * 1.4);
        }
      }

      for (let l = 0; l < LEVELS; l++) {
        const iso = -0.75 + (1.5 * l) / (LEVELS - 1);
        const major = l % 4 === 0;
        ctx.beginPath();
        ctx.lineWidth = major ? 2.2 : 1;
        ctx.strokeStyle = major ? TOPO.major : l % 2 ? TOPO.minorA : TOPO.minorB;
        for (let j = 0; j < rows - 1; j++) {
          for (let i = 0; i < cols - 1; i++) {
            const a = f[j * cols + i], b = f[j * cols + i + 1], c = f[(j + 1) * cols + i + 1], d = f[(j + 1) * cols + i];
            const idx = (a > iso ? 8 : 0) | (b > iso ? 4 : 0) | (c > iso ? 2 : 0) | (d > iso ? 1 : 0);
            if (idx === 0 || idx === 15) continue;
            const x0 = i * CELL, y0 = j * CELL;
            const top = () => [x0 + CELL * ((iso - a) / (b - a)), y0] as const;
            const right = () => [x0 + CELL, y0 + CELL * ((iso - b) / (c - b))] as const;
            const bottom = () => [x0 + CELL * ((iso - d) / (c - d)), y0 + CELL] as const;
            const left = () => [x0, y0 + CELL * ((iso - a) / (d - a))] as const;
            const seg = (p: readonly [number, number], q: readonly [number, number]) => {
              ctx.moveTo(p[0], p[1]);
              ctx.lineTo(q[0], q[1]);
            };
            switch (idx) {
              case 1: case 14: seg(left(), bottom()); break;
              case 2: case 13: seg(bottom(), right()); break;
              case 3: case 12: seg(left(), right()); break;
              case 4: case 11: seg(top(), right()); break;
              case 5: seg(left(), top()); seg(bottom(), right()); break;
              case 6: case 9: seg(top(), bottom()); break;
              case 7: case 8: seg(left(), top()); break;
              case 10: seg(left(), bottom()); seg(top(), right()); break;
            }
          }
        }
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      tRef.current += ((now - last) / 1000) * SPEED;
      last = now;
      draw();
      raf = requestAnimationFrame(loop);
    };

    draw();
    if (active && !reduce) {
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
    const onResize = () => draw();
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [active]);

  return <canvas ref={ref} aria-hidden className={`pointer-events-none size-full ${className}`} />;
}
