"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowRight } from "lucide-react";

const COLORS = [
  { id: "ivory", name: "Ivory White", swatch: "bg-n-0" },
  { id: "sand", name: "Sand Beige", swatch: "bg-sand-300" },
  { id: "black", name: "Obsidian Black", swatch: "bg-n-900" },
];

const STEPS = [
  { at: [0, 0.3], kicker: "Al frente", title: "Solo el monograma.", text: "Pequeño, centrado, sin ruido. La elegancia no necesita llamar la atención." },
  { at: [0.3, 0.58], kicker: "En la espalda", title: "Los cinco principios.", text: "Vision, Authenticity, Nobility, Timelessness, Excellence — en serif editorial." },
  { at: [0.58, 1], kicker: "Tres tonos", title: "Ivory, Sand y Obsidian.", text: "Una paleta que no sigue temporadas: se queda." },
] as const;

/** The Five Pillars Tee: gira con el scroll (frente → espalda) y luego cambia de color. Al subir, todo se deshace. */
export function ShirtFlip() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const rotateY = useTransform(scrollYProgress, [0.12, 0.42], [0, 180]);
  const scale = useTransform(scrollYProgress, [0, 0.12, 0.42, 1], [0.92, 1, 1, 0.96]);
  const sandOpacity = useTransform(scrollYProgress, [0.6, 0.7], [0, 1]);
  const blackOpacity = useTransform(scrollYProgress, [0.78, 0.88], [0, 1]);
  const activeSwatch = useTransform(scrollYProgress, [0, 0.65, 0.66, 0.83, 0.84, 1], [0, 0, 1, 1, 2, 2]);

  return (
    <section ref={ref} className="relative z-10 h-[340vh]">
      <div className="sticky top-0 flex h-[100svh] items-center">
        <div className="shell grid w-full items-center gap-8 md:grid-cols-2 md:gap-16">
          <div className="order-2 md:order-1">
            <p className="eyebrow text-sand-500">Pieza destacada · Essentials</p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.4rem)] leading-none text-n-900">The Five Pillars Tee</h2>
            <div className="relative mt-5 h-36 md:mt-8 md:h-40">
              {STEPS.map((s, i) => (
                <Step key={i} progress={scrollYProgress} range={s.at as unknown as [number, number]} last={i === STEPS.length - 1} first={i === 0}>
                  <p className="eyebrow text-n-400">{s.kicker}</p>
                  <p className="mt-3 font-serif text-3xl italic text-n-800">{s.title}</p>
                  <p className="mt-3 max-w-sm leading-relaxed text-n-600">{s.text}</p>
                </Step>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-3">
              {COLORS.map((c, i) => (
                <Swatch key={c.id} index={i} active={activeSwatch} className={c.swatch} label={c.name} />
              ))}
            </div>
            <Link
              href="/producto/the-five-pillars-tee"
              className="eyebrow mt-8 inline-flex items-center gap-3 rounded-full bg-n-900 px-7 py-4 text-n-0 transition-colors hover:bg-n-700"
            >
              Ver la pieza <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </div>

          <div className="order-1 flex justify-center md:order-2" style={{ perspective: 1600 }}>
            <motion.div style={{ rotateY, scale, transformStyle: "preserve-3d" }} className="relative aspect-[3/4] w-[min(54vw,26rem)] md:w-full md:max-w-[30rem]">
              <Face side="front" sand={sandOpacity} black={blackOpacity} />
              <Face side="back" sand={sandOpacity} black={blackOpacity} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Face({ side, sand, black }: { side: "front" | "back"; sand: MotionValue<number>; black: MotionValue<number> }) {
  const img = (c: string) => `/images/products/pillars-${c}-${side}.jpg`;
  return (
    <div
      className="absolute inset-0 overflow-hidden rounded-[var(--radius-card)] bg-n-100"
      style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden", transform: side === "back" ? "rotateY(180deg)" : undefined }}
    >
      <Image src={img("ivory")} alt={`The Five Pillars Tee — ${side === "front" ? "frente" : "espalda"}`} fill sizes="(min-width: 768px) 30rem, 70vw" className="object-cover" />
      <motion.div style={{ opacity: sand }} className="absolute inset-0">
        <Image src={img("sand")} alt="" fill sizes="(min-width: 768px) 30rem, 70vw" className="object-cover" />
      </motion.div>
      <motion.div style={{ opacity: black }} className="absolute inset-0">
        <Image src={img("black")} alt="" fill sizes="(min-width: 768px) 30rem, 70vw" className="object-cover" />
      </motion.div>
    </div>
  );
}

function Step({ progress, range, first, last, children }: { progress: MotionValue<number>; range: [number, number]; first: boolean; last: boolean; children: React.ReactNode }) {
  const [a, b] = range;
  const opacity = useTransform(progress, [a, a + 0.05, b - 0.05, b], [first ? 1 : 0, 1, 1, last ? 1 : 0]);
  const y = useTransform(progress, [a, a + 0.05, b - 0.05, b], [first ? 0 : 20, 0, 0, last ? 0 : -20]);
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-0">
      {children}
    </motion.div>
  );
}

function Swatch({ index, active, className, label }: { index: number; active: MotionValue<number>; className: string; label: string }) {
  const scale = useTransform(active, (v) => (Math.round(v) === index ? 1.25 : 1));
  const ringOpacity = useTransform(active, (v) => (Math.round(v) === index ? 1 : 0));
  return (
    <span className="relative grid size-7 place-items-center" title={label}>
      <motion.span style={{ opacity: ringOpacity }} className="absolute inset-0 rounded-full ring-1 ring-n-900" />
      <motion.span style={{ scale }} className={`size-4 rounded-full ring-1 ring-n-300 ${className}`} />
    </span>
  );
}
