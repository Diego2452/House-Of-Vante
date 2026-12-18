import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FEATURED, CONCEPT_NOTE_EN } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

export function Featured() {
  const items = FEATURED.slice(0, 4);
  return (
    <section className="relative z-10 bg-n-0 py-28 md:py-36">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <p className="eyebrow text-sand-500">DROP 001 — The Origin</p>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-none text-n-900">
              Piezas <span className="italic">esenciales.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/tienda" className="eyebrow inline-flex items-center gap-3 text-n-900 hover:text-n-500">
              Ver todo el drop <ArrowRight className="size-4" strokeWidth={1.5} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
          {items.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className="h-full">
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <p className="mt-12 text-center text-xs italic text-n-400">{CONCEPT_NOTE_EN}</p>
      </div>
    </section>
  );
}
