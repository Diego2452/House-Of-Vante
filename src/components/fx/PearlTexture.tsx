"use client";

/**
 * Fondo "label" de VANTÉ: una tela de texto (VANTÉ · monograma · los cinco pilares) que sigue
 * líneas de duna, apenas visible sobre el marfil, con reflejo perlado (como la tinta perla de un billete).
 *
 * · No se anima sola: el brillo solo se mueve con el mouse (en teléfonos, con el scroll).
 * · Capa fija detrás de todo el contenido, en todas las páginas.
 * · El texto viene de un mosaico continuo (/images/texture/vante-waves.png) usado como máscara;
 *   el color lo da un degradado cónico + radial alrededor del cursor. Barato: solo cambian 3 variables CSS.
 *
 * Para ajustar la intensidad, cambiá TEXT_OPACITY y SAND_OPACITY.
 */

import { useEffect, useRef } from "react";

const TEXT_OPACITY = 0.15; // qué tanto se ve el texto (0 = nada)
const SAND_OPACITY = 0.07; // foto de dunas de fondo

/* Tonos del reflejo perlado. Son la única excepción a la paleta 10-5-5 y viven solo en esta textura.
   Si se prefieren solo colores de la paleta, cambiá por: "#d1c2a8", "#a9ac90", "#f2ece1", "#b3a283", "#7f8362". */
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
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onPointer = (e: PointerEvent) => {
      x = (e.clientX / window.innerWidth) * 100;
      y = (e.clientY / window.innerHeight) * 100;
      queue();
    };
    // Teléfonos/tablets: sin mouse, el reflejo se desplaza con el scroll
    const coarse = window.matchMedia("(hover: none)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const s = window.scrollY;
      x = 50 + Math.sin(s / 700) * 38;
      y = 40 + Math.cos(s / 950) * 30;
      queue();
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    if (coarse && !reduced) window.addEventListener("scroll", onScroll, { passive: true });
    apply();
    return () => {
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const [a, b, c, d, e] = PEARL;
  return (
    <div ref={ref} aria-hidden className="pearl-texture pointer-events-none fixed inset-0 z-0">
      <div className="absolute inset-0 bg-cover bg-center mix-blend-multiply" style={{ backgroundImage: "url(/images/texture/sand-ripples.jpg)", opacity: SAND_OPACITY }} />
      <div
        className="pearl-texture__ink absolute inset-0"
        style={{
          opacity: TEXT_OPACITY,
          backgroundImage: [
            // Lejos del cursor: gris taupe (n-400). Cerca: aparece el nácar.
            "radial-gradient(circle 46vmax at var(--mx) var(--my), transparent 0%, transparent 18%, #9b8e7d 72%)",
            `conic-gradient(from var(--ma) at var(--mx) var(--my), ${a}, ${b}, ${c}, ${d}, ${e}, ${a})`,
          ].join(","),
        }}
      />
    </div>
  );
}
