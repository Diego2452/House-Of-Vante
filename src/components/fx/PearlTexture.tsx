"use client";

/**
 * Fondo "label" de VANTÉ: una tela de texto (VANTÉ · monograma · los cinco pilares) que sigue
 * líneas de duna, sobre el marfil, con reflejo perlado (como la tinta perla de un billete).
 *
 * Capas (todas fijas, detrás del contenido, en todas las páginas):
 *  1. Foto de dunas casi transparente.
 *  2. El texto, coloreado por un degradado nácar en forma de ola que fluye lento y sin fin.
 *  3. Un brillo más fuerte alrededor del cursor (en teléfonos sigue el scroll).
 * El texto es un mosaico continuo (/images/texture/vante-waves.png) usado como máscara, y el color
 * se mueve con transform (lo hace la GPU), así que es liviano.
 *
 * Solo se ve arriba: al bajar se va desvaneciendo y, a una pantalla de scroll (donde empieza el primer
 * texto después del hero), el fondo queda marfil liso. Al subir vuelve a aparecer.
 *
 * Ajustes rápidos: TEXT_OPACITY, GLOW_OPACITY, SAND_OPACITY, FLOW_SECONDS y FADE_SCREENS.
 */

import { useEffect, useRef } from "react";

const TEXT_OPACITY = 0.24; // qué tanto se ve el texto en general
const GLOW_OPACITY = 0.6; // intensidad del brillo junto al cursor
const SAND_OPACITY = 0.08; // foto de dunas de fondo
const FLOW_SECONDS = 70; // duración de una vuelta completa del degradado (más alto = más lento)
const FADE_SCREENS = 0.9; // cuántas pantallas de scroll tarda en desaparecer por completo

/* Tonos del nácar alrededor del cursor. Son, junto con /images/texture/pearl-waves.jpg, la única excepción
   a la paleta 10-5-5 y viven solo en esta textura. */
const PEARL = ["#b8789a", "#6f93bd", "#6aa58c", "#bf9c4e", "#907bc0"];

export function PearlTexture() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let x = 50,
      y = 35;
    const apply = () => {
      raf = 0;
      el.style.setProperty("--mx", `${x}%`);
      el.style.setProperty("--my", `${y}%`);
      el.style.setProperty("--ma", `${Math.round(x * 3.6 + y * 1.8)}deg`);
      // el degradado también se desplaza un poco con el cursor
      el.style.setProperty("--px", `${((x - 50) * 2.4).toFixed(1)}px`);
      el.style.setProperty("--py", `${((y - 50) * 2.4).toFixed(1)}px`);
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onPointer = (e: PointerEvent) => {
      x = (e.clientX / window.innerWidth) * 100;
      y = (e.clientY / window.innerHeight) * 100;
      queue();
    };
    const coarse = window.matchMedia("(hover: none)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const s = window.scrollY;
      x = 50 + Math.sin(s / 700) * 38;
      y = 40 + Math.cos(s / 950) * 30;
      queue();
    };
    // Desvanecido con el scroll (todas las páginas)
    const onFade = () => {
      const k = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * FADE_SCREENS)));
      const o = 1 - k * k * (3 - 2 * k);
      el.style.opacity = o.toFixed(3);
      el.dataset.off = o < 0.01 ? "true" : "false";
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onFade, { passive: true });
    window.addEventListener("resize", onFade);
    if (coarse && !reduced) window.addEventListener("scroll", onScroll, { passive: true });
    apply();
    onFade();
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onFade);
      window.removeEventListener("resize", onFade);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const [a, b, c, d, e] = PEARL;
  return (
    <div ref={ref} aria-hidden className="pearl-texture pointer-events-none fixed inset-0 z-0" style={{ ["--flow" as string]: `${FLOW_SECONDS}s` }}>
      <div className="absolute inset-0 bg-cover bg-center mix-blend-multiply" style={{ backgroundImage: "url(/images/texture/sand-ripples.jpg)", opacity: SAND_OPACITY }} />

      {/* Texto en todo el fondo, con el degradado de olas fluyendo */}
      <div className="pearl-texture__ink absolute inset-0 overflow-hidden" style={{ opacity: TEXT_OPACITY }}>
        <div className="pearl-texture__shift absolute inset-0">
          <div className="pearl-texture__flow" />
        </div>
      </div>

      {/* Brillo nácar junto al cursor */}
      <div
        className="pearl-texture__ink absolute inset-0"
        style={{
          opacity: GLOW_OPACITY,
          backgroundImage: `conic-gradient(from var(--ma) at var(--mx) var(--my), ${a}, ${b}, ${c}, ${d}, ${e}, ${a})`,
          WebkitMaskImage:
            "url(/images/texture/vante-waves.png), radial-gradient(circle 30vmax at var(--mx) var(--my), #000 0%, rgb(0 0 0 / 0.55) 35%, transparent 100%)",
          maskImage:
            "url(/images/texture/vante-waves.png), radial-gradient(circle 30vmax at var(--mx) var(--my), #000 0%, rgb(0 0 0 / 0.55) 35%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskComposite: "intersect",
        }}
      />
    </div>
  );
}
