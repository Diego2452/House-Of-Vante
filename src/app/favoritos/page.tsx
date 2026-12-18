"use client";

import Link from "next/link";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/lib/store";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProductCard } from "@/components/shop/ProductCard";

export default function FavoritosPage() {
  const { likes, ready, user } = useStore();
  const items = PRODUCTS.filter((p) => likes.includes(p.slug));

  return (
    <>
      <PageHeader eyebrow="Favoritos" title="Lo que" italic="te gustó.">
        {user ? "Tus favoritos quedan guardados en tu cuenta, en este navegador." : "Iniciá sesión para guardar tus favoritos en tu cuenta."}
      </PageHeader>
      <section className="shell pb-28">
        {ready && items.length === 0 ? (
          <div className="rounded-[var(--radius-card)] bg-n-100 px-8 py-20 text-center">
            <p className="font-serif text-3xl italic text-n-600">Todavía no tenés favoritos.</p>
            <Link href="/tienda" className="eyebrow mt-8 inline-block rounded-full bg-n-900 px-8 py-4 text-n-0 hover:bg-n-700">
              Explorar la tienda
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
            {items.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
