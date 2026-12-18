import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ShopGrid } from "./ShopGrid";
import { CONCEPT_NOTE } from "@/data/products";

export const metadata: Metadata = { title: "Tienda — Drop 001" };

export default function TiendaPage() {
  return (
    <>
      <PageHeader eyebrow="DROP 001 — The Origin" title="La colección" italic="completa.">
        Tres líneas, una misma filosofía. Elegí tus piezas, guardalas en favoritos y cotizá tu selección por Instagram.
      </PageHeader>
      <Suspense fallback={<div className="shell h-96" />}>
        <ShopGrid />
      </Suspense>
      <p className="shell pb-24 pt-16 text-center text-xs italic text-n-400">{CONCEPT_NOTE}</p>
    </>
  );
}
