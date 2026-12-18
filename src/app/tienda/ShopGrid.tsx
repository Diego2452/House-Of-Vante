"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { PRODUCTS, LINES, FIT_LABEL, type Fit, type Line } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";

const LINE_FILTERS: (Line | "todo")[] = ["todo", "essentials", "active", "signature"];
const FIT_FILTERS: (Fit | "todo")[] = ["todo", "hombre", "mujer", "unisex"];

export function ShopGrid() {
  const router = useRouter();
  const params = useSearchParams();
  const line = (params.get("linea") as Line | null) ?? "todo";
  const fit = (params.get("corte") as Fit | null) ?? "todo";

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params.toString());
    if (value === "todo") next.delete(key);
    else next.set(key, value);
    const qs = next.toString();
    router.replace(qs ? `/tienda?${qs}` : "/tienda", { scroll: false });
  };

  const list = PRODUCTS.filter((p) => (line === "todo" || p.line === line) && (fit === "todo" || p.fit === fit));

  return (
    <section className="shell">
      <div className="flex flex-col gap-4 rounded-[var(--radius-card)] bg-n-100 p-3 md:flex-row md:items-center md:justify-between">
        <FilterGroup label="Línea" options={LINE_FILTERS} value={line} onChange={(v) => setParam("linea", v)} labelOf={(v) => (v === "todo" ? "Todo" : LINES[v as Line].name)} />
        <FilterGroup label="Corte" options={FIT_FILTERS} value={fit} onChange={(v) => setParam("corte", v)} labelOf={(v) => (v === "todo" ? "Todos" : FIT_LABEL[v as Fit])} />
      </div>

      <p className="eyebrow mt-8 text-n-400">
        {list.length} {list.length === 1 ? "pieza" : "piezas"}
      </p>

      <motion.div layout className="mt-6 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <ProductCard product={p} priority={i < 4} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && <p className="py-24 text-center font-serif text-2xl italic text-n-500">No hay piezas con esa combinación todavía.</p>}
    </section>
  );
}

function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  labelOf,
}: {
  label: string;
  options: T[];
  value: string;
  onChange: (v: T) => void;
  labelOf: (v: T) => string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="eyebrow mr-2 px-2 text-[0.6rem] text-n-400">{label}</span>
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onChange(o)}
          aria-pressed={value === o}
          className={`eyebrow rounded-full px-4 py-2.5 text-[0.62rem] transition-colors ${value === o ? "bg-n-900 text-n-0" : "text-n-600 hover:bg-n-200"}`}
        >
          {labelOf(o)}
        </button>
      ))}
    </div>
  );
}
