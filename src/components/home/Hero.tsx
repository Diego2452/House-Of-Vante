"use client";

import Link from "next/link";
import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "motion/react";

const Brand3D = dynamic(() => import("@/components/fx/Brand3D"), { ssr: false });

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.86]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const lineH = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"]);

  return (
    <section ref={ref} className="relative z-10 flex h-[100svh] min-h-[680px] items-center pt-16 lg:pt-20">
      <motion.div style={{ scale, y, opacity }} className="shell flex flex-col items-center text-center">
        {/* Monograma 3D: gira con el scroll */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: EASE }}
          aria-hidden
          className="mb-6 h-[clamp(5.5rem,15svh,9.5rem)] w-[clamp(8rem,22svh,14rem)]"
        >
          <Brand3D />
        </motion.div>
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE }} className="eyebrow text-sand-500">
          The Beginning · Drop 001
        </motion.p>


        <h1 className="mt-8 font-serif text-[clamp(3.2rem,9vw,8.5rem)] tracking-[-0.01em] text-n-900">
          <span className="block overflow-hidden leading-[0.98]">
            <motion.span initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.3, ease: EASE }} className="block">
              Timeless
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.08em] italic leading-[1.05]">
            <motion.span initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 1.2, delay: 0.42, ease: EASE }} className="block">
              by Design.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="eyebrow mt-10 text-n-500"
        >
          Excellence without excess.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: EASE }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <Link href="/tienda" className="eyebrow rounded-full bg-n-900 px-8 py-4 text-n-0 transition-colors hover:bg-n-700">
            Explorar el Drop 001
          </Link>
          <Link href="/acerca" className="eyebrow rounded-full bg-sand-200 px-8 py-4 text-n-900 transition-colors hover:bg-sand-300">
            Nuestra filosofía
          </Link>
        </motion.div>
      </motion.div>

      {/* Indicador de scroll */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 flex-col items-center gap-3 [@media(max-height:820px)]:hidden">
        <span className="eyebrow text-[0.6rem] text-n-400">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-n-200">
          <motion.span style={{ height: lineH }} className="absolute inset-x-0 top-0 bg-n-900" />
        </span>
      </div>
    </section>
  );
}
