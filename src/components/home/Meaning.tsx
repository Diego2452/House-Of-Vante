"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Monogram } from "@/components/ui/Brand";

/** Un panel obsidiana que crece con el scroll hasta ocupar toda la pantalla (estilo presentación de Apple). */
export function Meaning() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });

  const width = useTransform(scrollYProgress, [0.15, 0.55], ["62%", "100%"]);
  const height = useTransform(scrollYProgress, [0.15, 0.55], ["58%", "100%"]);
  const radius = useTransform(scrollYProgress, [0.15, 0.55], [40, 0]);
  const wordScale = useTransform(scrollYProgress, [0.2, 0.6], [0.7, 1]);
  const lineOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);
  const lineY = useTransform(scrollYProgress, [0.55, 0.7], [24, 0]);
  const esOpacity = useTransform(scrollYProgress, [0.68, 0.82], [0, 1]);
  const monoRotate = useTransform(scrollYProgress, [0.3, 1], [-8, 0]);

  return (
    <section ref={ref} className="relative z-10 h-[230vh]">
      <div className="sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <motion.div
          style={{ width, height, borderRadius: radius }}
          className="relative flex items-center justify-center overflow-hidden bg-n-900 text-n-0"
        >
          <div className="shell flex flex-col items-start">
            <motion.p style={{ scale: wordScale }} className="origin-left font-serif text-[clamp(4.5rem,15vw,12rem)] leading-[0.9]">
              vanté.
            </motion.p>
            <p className="mt-4 font-serif text-lg italic text-sand-300 md:text-xl">/van-té/ · philosophy</p>

            <motion.div style={{ opacity: lineOpacity, y: lineY }} className="mt-10 h-px w-24 bg-n-600" />
            <motion.p style={{ opacity: lineOpacity, y: lineY }} className="mt-10 max-w-3xl font-serif text-[clamp(1.7rem,3.6vw,3.2rem)] leading-[1.12]">
              The art of becoming your best self without losing your essence.
            </motion.p>
            <motion.p style={{ opacity: esOpacity }} className="mt-6 max-w-xl text-base leading-relaxed text-n-300 md:text-lg">
              El arte de convertirte en tu mejor versión sin perder tu esencia. Mejorar con intención, sin necesidad de ostentar ni renunciar a quién sos.
            </motion.p>
          </div>

          <motion.div style={{ rotate: monoRotate, opacity: esOpacity }} className="absolute bottom-10 right-8 hidden md:block lg:right-16">
            <Monogram tone="ivory" className="w-20 opacity-90" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
