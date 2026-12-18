"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const PILLARS = [
  { letter: "V", en: "Vision", es: "Visión", text: "Tener el coraje de visualizar quién querés llegar a ser." },
  { letter: "A", en: "Authenticity", es: "Autenticidad", text: "Ser fiel a tu esencia, sin buscar la aprobación de los demás." },
  { letter: "N", en: "Nobility", es: "Nobleza", text: "La verdadera elegancia nace del carácter." },
  { letter: "T", en: "Timelessness", es: "Atemporalidad", text: "Trascender las modas y construir algo que perdure." },
  { letter: "É", en: "Excellence", es: "Excelencia", text: "Buscar la mejor versión de vos mismo en cada detalle." },
];

/* Recorrido de la línea en un lienzo 100×100 (se estira al alto real con preserveAspectRatio="none").
   Los nodos caen en y = 10, 30, 50, 70, 90 y la línea ondula suavemente entre x = 6 y x = 16;
   los textos van siempre a la derecha, sin cruzarse con la línea. */
const NODES = PILLARS.map((_, i) => ({ x: i % 2 === 0 ? 6 : 16, y: 10 + i * 20 }));
const PATH =
  `M 11 0 C 11 4, ${NODES[0].x} 4, ${NODES[0].x} ${NODES[0].y}` +
  NODES.slice(1)
    .map((n, i) => {
      const prev = NODES[i];
      return ` C ${prev.x} ${prev.y + 10}, ${n.x} ${n.y - 10}, ${n.x} ${n.y}`;
    })
    .join("") +
  ` C ${NODES[4].x} 96, 11 96, 11 100`;

/** "Five letters. One philosophy." — una línea baja, se curva y va encendiendo cada pilar. Reversible. */
export function PillarsPath() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const draw = useTransform(scrollYProgress, [0.04, 0.92], [0, 1]);
  const bigIndex = useTransform(scrollYProgress, [0.04, 0.92], [0, PILLARS.length - 0.001]);

  return (
    <section ref={ref} className="relative z-10 h-[420vh] bg-n-0/0">
      <div className="sticky top-0 flex h-[100svh] items-center">
        <div className="shell grid w-full items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
          {/* Izquierda: título + letra gigante que cambia */}
          <div className="hidden lg:block">
            <p className="eyebrow text-sand-500">Five letters. One philosophy.</p>
            <h2 className="mt-6 font-serif text-6xl leading-[1.02] text-n-900">
              Los cinco pilares
              <br />
              <span className="italic text-n-500">que forman el nombre.</span>
            </h2>
            <div className="relative mt-10 h-[15rem]">
              {PILLARS.map((p, i) => (
                <BigLetter key={p.letter} index={i} progress={bigIndex}>
                  {p.letter}
                </BigLetter>
              ))}
            </div>
          </div>

          {/* Derecha: la línea con sus nodos */}
          <div className="relative mt-10 h-[74svh] w-full lg:mt-0 lg:h-[78svh]">
            <p className="eyebrow absolute -top-8 left-0 text-sand-500 lg:hidden">Five letters. One philosophy.</p>
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible" aria-hidden>
              <path d={PATH} fill="none" stroke="var(--color-n-200)" strokeWidth={1} vectorEffect="non-scaling-stroke" />
              <motion.path d={PATH} fill="none" stroke="var(--color-n-900)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" style={{ pathLength: draw }} />
            </svg>

            {PILLARS.map((p, i) => (
              <Node key={p.letter} index={i} progress={draw} pillar={p} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BigLetter({ index, progress, children }: { index: number; progress: MotionValue<number>; children: string }) {
  const opacity = useTransform(progress, [index - 0.6, index - 0.2, index + 0.6, index + 1], [0, 1, 1, 0]);
  const y = useTransform(progress, [index - 0.6, index - 0.2, index + 0.6, index + 1], [40, 0, 0, -40]);
  return (
    <motion.span style={{ opacity, y }} className="absolute left-0 top-0 font-serif text-[15rem] leading-none text-sand-300">
      {children}
    </motion.span>
  );
}

function Node({ index, progress, pillar }: { index: number; progress: MotionValue<number>; pillar: (typeof PILLARS)[number] }) {
  const n = NODES[index];
  // La línea llega al nodo i aproximadamente en (y/100) del recorrido
  const at = n.y / 100;
  const dotScale = useTransform(progress, [at - 0.03, at], [0, 1]);
  const textOpacity = useTransform(progress, [at - 0.02, at + 0.05], [0, 1]);
  const textX = useTransform(progress, [at - 0.02, at + 0.05], [-16, 0]);

  return (
    <div className="absolute" style={{ left: `${n.x}%`, top: `${n.y}%` }}>
      <motion.span style={{ scale: dotScale }} className="absolute -left-[7px] -top-[7px] block size-3.5 rounded-full bg-n-900" />
      <motion.div
        style={{ opacity: textOpacity, x: textX }}
        className="absolute left-8 top-1/2 w-[min(22rem,calc(100vw-8rem))] lg:w-[min(24rem,30vw)] -translate-y-1/2 md:left-12"
      >
        <div className="flex items-baseline gap-3">
          <span className="font-serif text-3xl leading-none text-sand-500 md:text-4xl">{pillar.letter}</span>
          <p className="font-serif text-2xl leading-none text-n-900 md:text-3xl">{pillar.en}</p>
          <p className="eyebrow text-[0.58rem] text-n-400">{pillar.es}</p>
        </div>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-n-600 md:text-base">{pillar.text}</p>
      </motion.div>
    </div>
  );
}
