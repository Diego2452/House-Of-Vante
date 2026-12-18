"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

/** Origen costarricense. La imagen se acerca al bajar y se aleja al subir. */
export function Origin() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.82, 1, 1.04]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const rotate = useTransform(scrollYProgress, [0, 0.5], [-3, 0]);

  return (
    <section ref={ref} className="relative z-10 py-32 md:py-44">
      <div className="shell grid items-center gap-14 md:grid-cols-2">
        <motion.div style={{ scale, rotate }} className="relative mx-auto aspect-square w-full max-w-[30rem] overflow-hidden rounded-[var(--radius-card)] bg-olive-500">
          <motion.div style={{ y: imgY }} className="absolute -inset-[8%]">
            <Image src="/images/editorial/origin-volcano.jpg" alt="Volcán costarricense al amanecer con la frase Born in Costa Rica, Made for the world" fill sizes="(min-width: 768px) 30rem, 90vw" className="object-cover" />
          </motion.div>
        </motion.div>

        <motion.div style={{ y: textY }}>
          <p className="eyebrow text-olive-300">Origen</p>
          <h2 className="mt-5 font-serif text-[clamp(2.6rem,5.4vw,4.8rem)] leading-[1.02] text-n-900">
            Born in Costa Rica.
            <br />
            <span className="italic text-n-500">Made for the world.</span>
          </h2>
          <p className="mt-8 max-w-md text-lg leading-relaxed text-n-600">
            VANTÉ nace en Costa Rica con una visión internacional: convertirse en una casa de moda costarricense reconocida por su identidad
            atemporal, sus acabados y la coherencia entre lo que comunica y lo que entrega.
          </p>
          <p className="mt-6 font-serif text-xl italic text-n-700">Nacida en Costa Rica. Creada para el mundo.</p>
        </motion.div>
      </div>
    </section>
  );
}
