"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

const TEXT = "VANTÉ is more than what you wear. It is who you choose to become.";
const ES = "VANTÉ es más que lo que vestís. Es quien elegís llegar a ser.";

/** Manifiesto que se "escribe" palabra por palabra con el scroll — y se borra al subir. */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const words = TEXT.split(" ");
  const esOpacity = useTransform(scrollYProgress, [0.72, 0.86], [0, 1]);
  const esY = useTransform(scrollYProgress, [0.72, 0.86], [16, 0]);
  const rule = useTransform(scrollYProgress, [0.05, 0.75], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative z-10 h-[260vh]">
      <div className="sticky top-0 flex h-[100svh] items-center">
        <div className="shell">
          <p className="eyebrow text-sand-500">The meaning of VANTÉ</p>
          <div className="mt-6 h-px w-full max-w-md bg-n-200">
            <motion.div style={{ width: rule }} className="h-full bg-n-900" />
          </div>
          <p className="mt-10 max-w-5xl font-serif text-[clamp(2.1rem,5.2vw,4.6rem)] leading-[1.08] text-n-900">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[0.05 + (i / words.length) * 0.65, 0.05 + ((i + 1) / words.length) * 0.65]}>
                {w}
              </Word>
            ))}
          </p>
          <motion.p style={{ opacity: esOpacity, y: esY }} className="mt-8 max-w-xl font-serif text-xl italic text-n-500 md:text-2xl">
            {ES}
          </motion.p>
        </div>
      </div>
    </section>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [10, 0]);
  return (
    <motion.span style={{ opacity, y }} className="mr-[0.25em] inline-block">
      {children}
    </motion.span>
  );
}
