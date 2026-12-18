"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

const PARTS = ["Caja rígida marfil mate", "Cinta satinada negra", "Papel seda claro", "Hang tag texturizado", "Tarjeta de agradecimiento"];

/** The VANTÉ Experience: la foto del empaque se "abre" desde el centro al bajar. */
export function Experience() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const inset = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const clipPath = useTransform(inset, (v) => `inset(${v}% ${v}% ${v}% ${v}% round 1.25rem)`);
  const scale = useTransform(scrollYProgress, [0, 1], [1.25, 1]);

  return (
    <section ref={ref} className="relative z-10 bg-sand-100 py-28 md:py-36">
      <div className="shell grid items-center gap-14 md:grid-cols-[1.25fr_1fr]">
        <motion.div style={{ clipPath }} className="relative aspect-square w-full overflow-hidden">
          <motion.div style={{ scale }} className="absolute inset-0">
            <Image src="/images/editorial/packaging.jpg" alt="Empaque VANTÉ: caja marfil con cinta negra y hang tag" fill sizes="(min-width: 768px) 55vw, 90vw" className="object-cover" />
          </motion.div>
        </motion.div>

        <div>
          <p className="eyebrow text-sand-500">The VANTÉ Experience</p>
          <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.05] text-n-900">
            Una experiencia <span className="italic">sin excesos.</span>
          </h2>
          <ul className="mt-10">
            {PARTS.map((p, i) => (
              <motion.li
                key={p}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.6 }}
                transition={{ duration: 0.7, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-baseline gap-5 py-3"
              >
                <span className="font-serif text-sm text-sand-500">0{i + 1}</span>
                <span className="text-lg text-n-700">{p}</span>
              </motion.li>
            ))}
          </ul>
          <p className="mt-10 rounded-[var(--radius-card)] bg-sand-200 px-7 py-6 font-serif text-xl italic leading-snug text-n-800">
            Made for those who value simplicity, quality and individuality.
          </p>
        </div>
      </div>
    </section>
  );
}
