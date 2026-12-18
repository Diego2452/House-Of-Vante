"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Check, Minus, Plus } from "lucide-react";
import { CONCEPT_NOTE, CONCEPT_NOTE_EN, FIT_LABEL, LINES, formatPrice, getProduct } from "@/data/products";
import { LikeButton } from "@/components/shop/LikeButton";
import { useStore } from "@/lib/store";

export function ProductView({ slug }: { slug: string }) {
  const product = getProduct(slug)!;
  const params = useSearchParams();
  const initialColor = product.colors.find((c) => c.id === params.get("color")) ?? product.colors[0];

  const [color, setColor] = useState(initialColor);
  const [imgIndex, setImgIndex] = useState(0);
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [needSize, setNeedSize] = useState(false);
  const { addToCart } = useStore();

  const images = color.images;
  const current = images[Math.min(imgIndex, images.length - 1)];

  const onAdd = () => {
    if (!size) {
      setNeedSize(true);
      return;
    }
    addToCart({ slug: product.slug, color: color.id, size, qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  };

  return (
    <section className="shell pb-16 pt-24 md:pt-32">
      <Link href="/tienda" className="eyebrow inline-flex items-center gap-2 text-n-500 hover:text-n-900">
        <ArrowLeft className="size-4" strokeWidth={1.5} /> Tienda
      </Link>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        {/* Galería */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-n-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image src={current} alt={`${product.name} — ${color.name}`} fill priority sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute right-4 top-4">
              <LikeButton slug={product.slug} size="lg" />
            </div>
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setImgIndex(i)}
                  aria-label={`Ver imagen ${i + 1}`}
                  className={`relative aspect-square overflow-hidden rounded-xl bg-n-100 transition-opacity ${i === imgIndex ? "opacity-100" : "opacity-55 hover:opacity-90"}`}
                >
                  <Image src={src} alt="" fill sizes="150px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Información */}
        <div>
          <p className="eyebrow text-sand-500">
            {LINES[product.line].name} · {FIT_LABEL[product.fit]}
            {product.badge ? ` · ${product.badge}` : ""}
          </p>
          <h1 className="mt-4 font-serif text-[clamp(2.4rem,4.4vw,3.8rem)] leading-[1.02] text-n-900">{product.name}</h1>
          <p className="mt-3 font-serif text-xl italic text-n-500">{product.tagline}</p>
          <p className="mt-6 text-lg text-n-800">{formatPrice(product.price)}</p>
          <p className="mt-6 leading-relaxed text-n-600">{product.description}</p>

          {/* Color */}
          <div className="mt-10">
            <p className="eyebrow text-[0.62rem] text-n-400">
              Color — <span className="text-n-900">{color.name}</span>
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setColor(c);
                    setImgIndex(0);
                  }}
                  aria-label={c.name}
                  aria-pressed={c.id === color.id}
                  className={`size-9 rounded-full ring-1 ring-offset-[3px] ring-offset-n-0 transition ${c.swatch} ${c.id === color.id ? "ring-n-900" : "ring-n-300 hover:ring-n-500"}`}
                />
              ))}
            </div>
          </div>

          {/* Talla */}
          <div className="mt-8">
            <p className="eyebrow text-[0.62rem] text-n-400">Talla</p>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:max-w-sm">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSize(s);
                    setNeedSize(false);
                  }}
                  aria-pressed={size === s}
                  className={`rounded-xl py-3.5 text-sm transition-colors ${product.sizes.length === 1 ? "col-span-2" : ""} ${
                    size === s ? "bg-n-900 text-n-0" : "bg-n-100 text-n-700 hover:bg-n-200"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {needSize && <p className="mt-3 text-sm text-olive-300">Elegí una talla para continuar.</p>}
          </div>

          {/* Cantidad + agregar */}
          <div className="mt-8 flex flex-wrap items-stretch gap-3">
            <div className="flex items-center rounded-full bg-n-100">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Menos" className="grid size-12 place-items-center text-n-700">
                <Minus className="size-4" strokeWidth={1.5} />
              </button>
              <span className="w-6 text-center tabular-nums">{qty}</span>
              <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Más" className="grid size-12 place-items-center text-n-700">
                <Plus className="size-4" strokeWidth={1.5} />
              </button>
            </div>
            <button
              type="button"
              onClick={onAdd}
              className="eyebrow flex min-w-56 flex-1 items-center justify-center gap-2 rounded-full bg-n-900 px-8 py-4 text-n-0 transition-colors hover:bg-n-700"
            >
              <AnimatePresence mode="wait" initial={false}>
                {added ? (
                  <motion.span key="ok" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="inline-flex items-center gap-2">
                    <Check className="size-4" /> Agregado al carrito
                  </motion.span>
                ) : (
                  <motion.span key="add" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                    Agregar al carrito
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
          {added && (
            <Link href="/carrito" className="eyebrow mt-4 inline-block text-n-900 underline underline-offset-4">
              Ir al carrito y cotizar
            </Link>
          )}

          {/* Detalles */}
          <div className="mt-12 rounded-[var(--radius-card)] bg-n-100 p-7">
            <p className="eyebrow text-[0.62rem] text-n-400">Detalles propuestos</p>
            <ul className="mt-4 space-y-2.5">
              {product.details.map((d) => (
                <li key={d} className="flex gap-3 text-n-700">
                  <span className="mt-2.5 block size-1 shrink-0 rounded-full bg-sand-500" />
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-n-500">
              {CONCEPT_NOTE} <span className="italic">{CONCEPT_NOTE_EN}</span> Materiales y acabados pendientes de muestra y validación.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
