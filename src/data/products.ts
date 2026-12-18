/**
 * CATÁLOGO DE VANTÉ — Drop 001 "The Origin"
 * ─────────────────────────────────────────────────────────────
 * No hay base de datos: todos los productos viven en este archivo.
 *
 * Para AGREGAR un producto:
 *   1. Copiá las fotos a /public/images/products/
 *   2. Duplicá un objeto de la lista `PRODUCTS`, cambiale el `slug` (único, sin espacios)
 *      y llená los datos.
 *   3. Guardá. Listo: aparece en la tienda, el inicio (si `featured: true`) y su propia página.
 *
 * `price` en colones (₡). Si es `null`, el sitio muestra "Precio a cotizar".
 * Todas las imágenes actuales son conceptos digitales (ver `CONCEPT_NOTE`).
 */

export type Line = "essentials" | "active" | "signature";
export type Fit = "unisex" | "hombre" | "mujer";

export type ColorOption = {
  id: string;
  name: string;
  /** Token de la paleta 10-5-5 que representa el color en el selector. */
  swatch: string;
  images: string[];
};

export type Product = {
  slug: string;
  name: string;
  line: Line;
  fit: Fit;
  tagline: string;
  description: string;
  details: string[];
  colors: ColorOption[];
  sizes: string[];
  price: number | null;
  badge?: string;
  featured?: boolean;
};

export const CONCEPT_NOTE = "Diseño conceptual — Producto final actualmente en desarrollo.";
export const CONCEPT_NOTE_EN = "Concept preview — Final product currently in development.";

export const LINES: Record<Line, { name: string; en: string; tagline: string; description: string; cover: string }> = {
  essentials: {
    name: "Essentials",
    en: "Everyday essentials",
    tagline: "Elegancia, autenticidad y seguridad.",
    description: "Prendas oversized de algodón de tacto premium para el día a día. Siluetas que no pasan de moda.",
    cover: "/images/products/pillars-ivory-back.jpg",
  },
  active: {
    name: "Active",
    en: "Performance wear",
    tagline: "Disciplina, evolución y superación personal.",
    description: "Ropa técnica de ajuste atlético para entrenar con la misma intención con la que vivís.",
    cover: "/images/products/performance-black-front.jpg",
  },
  signature: {
    name: "Signature",
    en: "Accessories",
    tagline: "Identidad, carácter e individualidad.",
    description: "Gorras y accesorios que llevan la firma de la casa: el monograma o el nombre, nunca ambos gritando.",
    cover: "/images/products/cap-signature-black-hero.jpg",
  },
};

const IMG = "/images/products/";
const TEE_SIZES = ["S", "M", "L", "XL"];
const WOMEN_SIZES = ["XS", "S", "M", "L"];

export const PRODUCTS: Product[] = [
  /* ───────────── ESSENTIALS ───────────── */
  {
    slug: "the-essential-tee",
    name: "The Essential Tee",
    line: "essentials",
    fit: "unisex",
    tagline: "La base de todo guardarropa.",
    description:
      "Camiseta oversized unisex con hombro caído y cuello reforzado. El monograma bordado, pequeño y al centro: nada más hace falta.",
    details: ["Algodón peinado de tacto premium", "Corte oversized, hombro caído", "Cuello rib reforzado", "Preencogida"],
    colors: [
      {
        id: "cream",
        name: "Cream",
        swatch: "bg-sand-100",
        images: [IMG + "essential-cream-front.jpg", IMG + "essential-cream-back.jpg", IMG + "essential-cream-detail.jpg", IMG + "essential-model.jpg"],
      },
    ],
    sizes: TEE_SIZES,
    price: null,
    featured: true,
  },
  {
    slug: "the-five-pillars-tee",
    name: "The Five Pillars Tee",
    line: "essentials",
    fit: "unisex",
    tagline: "Vision · Authenticity · Nobility · Timelessness · Excellence.",
    description:
      "Los cinco principios que forman el nombre VANTÉ, impresos en la espalda con tipografía editorial. Al frente, solo el monograma.",
    details: ["Algodón peinado de tacto premium", "Corte oversized unisex", "Estampado en espalda", "Monograma frontal discreto"],
    colors: [
      { id: "ivory", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "pillars-ivory-back.jpg", IMG + "pillars-ivory-front.jpg"] },
      { id: "sand", name: "Sand Beige", swatch: "bg-sand-300", images: [IMG + "pillars-sand-back.jpg", IMG + "pillars-sand-front.jpg"] },
      { id: "black", name: "Obsidian Black", swatch: "bg-n-900", images: [IMG + "pillars-black-back.jpg", IMG + "pillars-black-front.jpg"] },
    ],
    sizes: TEE_SIZES,
    price: null,
    featured: true,
  },
  {
    slug: "timeless-by-design-tee",
    name: "Timeless by Design Tee",
    line: "essentials",
    fit: "unisex",
    tagline: "El eslogan de la casa, en la espalda.",
    description: "Oversized de algodón pesado con “Timeless by Design.” en serif editorial y el monograma debajo.",
    details: ["Algodón pesado", "Corte oversized", "Estampado editorial en espalda", "Etiqueta tejida VANTÉ"],
    colors: [
      {
        id: "cream",
        name: "Cream",
        swatch: "bg-sand-100",
        images: [IMG + "timeless-cream-back.jpg", IMG + "timeless-cream-front.jpg", IMG + "timeless-cream-detail.jpg"],
      },
    ],
    sizes: TEE_SIZES,
    price: null,
  },
  {
    slug: "the-founder-edition",
    name: "The Founder Edition",
    line: "essentials",
    fit: "unisex",
    tagline: "Never lose your essence.",
    description:
      "Edición limitada con una ilustración de perfil en línea fina y la frase “Never lose your essence.” Una pieza para quienes estuvieron desde el principio.",
    details: ["Edición limitada", "Algodón peinado de tacto premium", "Corte oversized", "Ilustración en espalda"],
    colors: [{ id: "ivory", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "founder-ivory-back.jpg", IMG + "founder-ivory-front.jpg"] }],
    sizes: TEE_SIZES,
    price: null,
    badge: "Edición limitada",
    featured: true,
  },
  {
    slug: "the-founder-edition-women",
    name: "The Founder Edition — Women",
    line: "essentials",
    fit: "mujer",
    tagline: "Never lose your essence.",
    description: "La edición del fundador en corte femenino, ajustado y limpio. Colección limitada.",
    details: ["Edición limitada", "Corte femenino", "Ilustración en espalda", "Monograma frontal"],
    colors: [
      { id: "ivory", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "founder-women-ivory-back.jpg", IMG + "founder-women-ivory-front.jpg", IMG + "women-founder-models.jpg"] },
    ],
    sizes: WOMEN_SIZES,
    price: null,
    badge: "Edición limitada",
  },
  {
    slug: "the-essential-tee-women",
    name: "The Essential Tee — Women",
    line: "essentials",
    fit: "mujer",
    tagline: "Simple, preciso, atemporal.",
    description: "La camiseta esencial en corte femenino, con el monograma al centro del pecho.",
    details: ["Algodón de tacto premium", "Corte femenino regular", "Monograma frontal"],
    colors: [
      { id: "black", name: "Obsidian Black", swatch: "bg-n-900", images: [IMG + "essential-women-black.jpg"] },
      { id: "olive", name: "Olive Green", swatch: "bg-olive-300", images: [IMG + "essential-women-olive.jpg"] },
      { id: "ivory", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "essential-women-ivory.jpg"] },
      { id: "sand", name: "Sand Beige", swatch: "bg-sand-300", images: [IMG + "essential-women-sand.jpg"] },
    ],
    sizes: WOMEN_SIZES,
    price: null,
  },

  /* ───────────── ACTIVE ───────────── */
  {
    slug: "the-performance-tee",
    name: "The Performance Tee",
    line: "active",
    fit: "hombre",
    tagline: "Refined by discipline.",
    description:
      "Camiseta técnica athletic fit con el monograma y VANTÉ en contraste. Pensada para entrenar sin renunciar a la elegancia.",
    details: ["Propuesta: poliéster / elastano", "Athletic fit", "Elasticidad en cuatro direcciones (a verificar)", "Secado rápido (a verificar)"],
    colors: [
      { id: "black", name: "Obsidian Black", swatch: "bg-n-900", images: [IMG + "performance-black-front.jpg", IMG + "performance-black-back.jpg"] },
      { id: "white", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "performance-white-front.jpg"] },
    ],
    sizes: TEE_SIZES,
    price: null,
    featured: true,
  },
  {
    slug: "the-active-tee-women",
    name: "The Active Tee — Women",
    line: "active",
    fit: "mujer",
    tagline: "Performance fabric. Quiet confidence.",
    description: "Camiseta técnica de ajuste ceñido con costuras ergonómicas y mangas raglán.",
    details: ["Tejido técnico", "Mangas raglán", "Costuras ergonómicas", "Monograma frontal"],
    colors: [
      { id: "sand", name: "Sand Beige", swatch: "bg-sand-300", images: [IMG + "active-women-sand-front.jpg", IMG + "active-women-sand-back.jpg"] },
      { id: "ivory", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "active-women-ivory-front.jpg", IMG + "active-women-ivory-back.jpg"] },
      { id: "black", name: "Obsidian Black", swatch: "bg-n-900", images: [IMG + "active-women-black-front.jpg", IMG + "active-women-black-back.jpg"] },
      { id: "olive", name: "Olive Green", swatch: "bg-olive-300", images: [IMG + "active-women-olive-front.jpg", IMG + "active-women-olive-back.jpg"] },
    ],
    sizes: WOMEN_SIZES,
    price: null,
  },
  {
    slug: "the-active-bra",
    name: "The Active Bra",
    line: "active",
    fit: "mujer",
    tagline: "Soporte medio, diseño ergonómico.",
    description: "Top deportivo con espalda olímpica y el monograma al frente y en la espalda.",
    details: ["Soporte medio", "Espalda olímpica", "Costuras planas", "Tejido ligero y transpirable"],
    colors: [
      { id: "black", name: "Obsidian Black", swatch: "bg-n-900", images: [IMG + "bra-black.jpg", IMG + "bra-detail.jpg"] },
      { id: "olive", name: "Olive Green", swatch: "bg-olive-300", images: [IMG + "bra-olive.jpg", IMG + "bra-detail.jpg"] },
      { id: "ivory", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "bra-ivory.jpg"] },
      { id: "sand", name: "Sand Beige", swatch: "bg-sand-300", images: [IMG + "bra-sand.jpg"] },
    ],
    sizes: WOMEN_SIZES,
    price: null,
  },
  {
    slug: "the-active-shorts",
    name: "The Active Shorts",
    line: "active",
    fit: "mujer",
    tagline: "Libertad de movimiento.",
    description: "Shorts de tiro alto y pretina ancha, con el monograma en la pierna.",
    details: ["Tiro alto", "Pretina ancha", "Costuras planas", "Secado rápido (a verificar)"],
    colors: [
      { id: "black", name: "Obsidian Black", swatch: "bg-n-900", images: [IMG + "shorts-black.jpg"] },
      { id: "olive", name: "Olive Green", swatch: "bg-olive-300", images: [IMG + "shorts-olive.jpg"] },
      { id: "ivory", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "shorts-ivory.jpg"] },
      { id: "sand", name: "Sand Beige", swatch: "bg-sand-300", images: [IMG + "shorts-sand.jpg"] },
    ],
    sizes: WOMEN_SIZES,
    price: null,
  },

  /* ───────────── SIGNATURE ───────────── */
  {
    slug: "the-signature-cap",
    name: "The Signature Cap",
    line: "signature",
    fit: "unisex",
    tagline: "El monograma, bordado.",
    description: "Gorra de seis paneles en sarga de algodón con el monograma bordado al frente. Acabado mate.",
    details: ["Sarga de algodón", "Seis paneles, visera curva", "Monograma bordado", "Cierre ajustable con hebilla metálica"],
    colors: [
      { id: "black", name: "Obsidian Black", swatch: "bg-n-900", images: [IMG + "cap-signature-black-hero.jpg", IMG + "cap-signature-black-2.jpg", IMG + "cap-signature-black.jpg"] },
      { id: "sand", name: "Sand Beige", swatch: "bg-sand-300", images: [IMG + "cap-signature-sand-hero.jpg", IMG + "cap-signature-sand-2.jpg", IMG + "cap-signature-sand.jpg"] },
      { id: "white", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "cap-signature-white.jpg"] },
    ],
    sizes: ["Ajustable"],
    price: null,
    featured: true,
  },
  {
    slug: "the-modern-cap",
    name: "The Modern Cap",
    line: "signature",
    fit: "unisex",
    tagline: "El nombre, en mayúsculas espaciadas.",
    description: "La misma gorra, con el logotipo VANTÉ bordado en su versión Modern.",
    details: ["Sarga de algodón", "Seis paneles, visera curva", "Logotipo bordado", "Cierre ajustable con hebilla metálica"],
    colors: [
      { id: "black", name: "Obsidian Black", swatch: "bg-n-900", images: [IMG + "cap-modern-black-2.jpg", IMG + "cap-modern-black.jpg"] },
      { id: "white", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "cap-modern-white-2.jpg", IMG + "cap-modern-white.jpg"] },
      { id: "sand", name: "Sand Beige", swatch: "bg-sand-300", images: [IMG + "cap-modern-sand.jpg"] },
    ],
    sizes: ["Ajustable"],
    price: null,
  },
  {
    slug: "the-crew-socks",
    name: "The Crew Socks",
    line: "signature",
    fit: "unisex",
    tagline: "Hasta el último detalle.",
    description: "Medias altas acanaladas con el monograma tejido.",
    details: ["Caña alta acanalada", "Monograma tejido", "Planta acolchada"],
    colors: [
      { id: "white", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "socks-crew.jpg"] },
      { id: "black", name: "Obsidian Black", swatch: "bg-n-900", images: [IMG + "socks-crew.jpg"] },
    ],
    sizes: ["S/M", "L/XL"],
    price: null,
  },
  {
    slug: "the-ankle-socks",
    name: "The Ankle Socks",
    line: "signature",
    fit: "unisex",
    tagline: "Discretas por diseño.",
    description: "Medias tobilleras con el monograma tejido en el puño.",
    details: ["Caña tobillera", "Monograma tejido", "Planta acolchada"],
    colors: [
      { id: "white", name: "Ivory White", swatch: "bg-n-0", images: [IMG + "socks-ankle.jpg"] },
      { id: "black", name: "Obsidian Black", swatch: "bg-n-900", images: [IMG + "socks-ankle.jpg"] },
    ],
    sizes: ["S/M", "L/XL"],
    price: null,
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
export const FEATURED = PRODUCTS.filter((p) => p.featured);

export const FIT_LABEL: Record<Fit, string> = { unisex: "Unisex", hombre: "Hombre", mujer: "Mujer" };

export function formatPrice(price: number | null) {
  if (price === null) return "Precio a cotizar";
  return new Intl.NumberFormat("es-CR", { style: "currency", currency: "CRC", maximumFractionDigits: 0 }).format(price);
}
