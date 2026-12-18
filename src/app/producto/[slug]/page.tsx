import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PRODUCTS, getProduct } from "@/data/products";
import { ProductView } from "./ProductView";
import { ProductCard } from "@/components/shop/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name, description: p.description, openGraph: { images: [p.colors[0].images[0]] } } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.line === product.line && p.slug !== product.slug).slice(0, 4);

  return (
    <>
      <Suspense fallback={<div className="h-screen" />}>
        <ProductView slug={product.slug} />
      </Suspense>

      {related.length > 0 && (
        <section className="bg-n-0 py-24">
          <div className="shell">
            <Reveal>
              <h2 className="font-serif text-4xl text-n-900">
                De la misma <span className="italic">línea.</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-6">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.06} className="h-full">
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
