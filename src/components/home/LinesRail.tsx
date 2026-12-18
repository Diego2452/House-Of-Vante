"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { LINES, type Line } from "@/data/products";

const ORDER: Line[] = ["essentials", "active", "signature"];
const COVERS: Record<Line, string> = {
  essentials: "/images/products/essential-model.jpg",
  active: "/images/products/performance-black-front.jpg",
  signature: "/images/products/cap-signature-black-hero.jpg",
};

/** Scroll vertical → recorrido horizontal por las tres líneas. */
export function LinesRail() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // Cada línea se queda quieta un momento antes de pasar a la siguiente
  const x = useTransform(scrollYProgress, [0.06, 0.3, 0.44, 0.68, 0.82, 1], ["0%", "0%", "-33.3333%", "-33.3333%", "-66.6667%", "-66.6667%"]);
  const bar = useTransform(scrollYProgress, [0.06, 0.82], ["33.3%", "100%"]);

  return (
    <section ref={ref} className="relative z-10 h-[360vh] bg-sand-100">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <div className="shell flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-sand-500">House of Vanté</p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-none text-n-900">
              Tres líneas, <span className="italic">una filosofía.</span>
            </h2>
          </div>
          <div className="hidden w-48 md:block">
            <div className="h-px w-full bg-sand-300">
              <motion.div style={{ width: bar }} className="h-full bg-n-900" />
            </div>
            <p className="eyebrow mt-3 text-right text-[0.6rem] text-n-500">Essentials · Active · Signature</p>
          </div>
        </div>

        <div className="mt-6 overflow-visible md:mt-10">
          <motion.div style={{ x }} className="flex w-[300%]">
            {ORDER.map((id, i) => {
              const l = LINES[id];
              return (
                <div key={id} className="w-1/3 shrink-0">
                  <div className="shell grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-14">
                    <div className="relative h-[34svh] w-full overflow-hidden rounded-[var(--radius-card)] bg-sand-200 md:h-[58svh]">
                      <Image src={COVERS[id]} alt={`Línea ${l.name}`} fill sizes="(min-width: 768px) 50vw, 90vw" className="object-cover" />
                    </div>
                    <div>
                      <p className="font-serif text-5xl text-sand-400 md:text-8xl">0{i + 1}</p>
                      <h3 className="mt-1 font-serif text-4xl text-n-900 md:mt-2 md:text-6xl">{l.name}</h3>
                      <p className="eyebrow mt-3 text-n-400">{l.en}</p>
                      <p className="mt-4 font-serif text-xl italic text-n-700 md:mt-6 md:text-2xl">{l.tagline}</p>
                      <p className="mt-3 hidden max-w-md leading-relaxed text-n-600 sm:block md:mt-4">{l.description}</p>
                      <Link
                        href={`/tienda?linea=${id}`}
                        className="eyebrow mt-6 inline-flex md:mt-8 items-center gap-3 rounded-full bg-n-900 px-7 py-4 text-n-0 transition-colors hover:bg-n-700"
                      >
                        Ver {l.name} <ArrowRight className="size-4" strokeWidth={1.5} />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
