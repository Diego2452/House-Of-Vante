"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FIT_LABEL, LINES, formatPrice, type Product } from "@/data/products";
import { LikeButton } from "@/components/shop/LikeButton";

/** Tarjeta de producto: sin bordes, se separa por color de fondo. Al pasar el mouse muestra la segunda foto. */
export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  const [color, setColor] = useState(product.colors[0]);
  const [a, b] = [color.images[0], color.images[1] ?? color.images[0]];

  return (
    <article className="group flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-card)] bg-n-100">
        <Link href={`/producto/${product.slug}?color=${color.id}`} aria-label={product.name} className="absolute inset-0">
          <Image
            src={a}
            alt={`${product.name} — ${color.name}`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 282px, (min-width: 640px) 45vw, 90vw"
            className="object-cover transition-[opacity,transform] duration-700 ease-[var(--ease-lux)] group-hover:scale-[1.03]"
          />
          {b !== a && (
            <Image
              src={b}
              alt=""
              fill
              sizes="(min-width: 1024px) 282px, (min-width: 640px) 45vw, 90vw"
              className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
        </Link>
        {product.badge && (
          <span className="eyebrow pointer-events-none absolute left-3 top-3 rounded-full bg-n-0/90 px-3 py-1.5 text-[0.58rem] text-n-900">
            {product.badge}
          </span>
        )}
        <div className="absolute right-3 top-3">
          <LikeButton slug={product.slug} />
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <p className="eyebrow text-[0.6rem] text-n-400">
          {LINES[product.line].name} · {FIT_LABEL[product.fit]}
        </p>
        <Link href={`/producto/${product.slug}?color=${color.id}`} className="mt-1.5 font-serif text-xl leading-tight text-n-900 hover:text-n-600">
          {product.name}
        </Link>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <p className="text-sm text-n-500">{formatPrice(product.price)}</p>
          {product.colors.length > 1 && (
            <div className="flex gap-1.5" role="radiogroup" aria-label="Color">
              {product.colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  role="radio"
                  aria-checked={c.id === color.id}
                  aria-label={c.name}
                  title={c.name}
                  onClick={() => setColor(c)}
                  className={`size-4 rounded-full ring-1 ring-offset-2 ring-offset-n-0 transition ${c.swatch} ${c.id === color.id ? "ring-n-900" : "ring-n-300"}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
