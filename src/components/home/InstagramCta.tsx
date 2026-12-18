import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE, instagramProfileUrl } from "@/config/site";
import { Monogram } from "@/components/ui/Brand";
import { Reveal } from "@/components/ui/Reveal";

const STEPS = [
  { n: "01", title: "Elegí", text: "Guardá tus piezas favoritas y armá tu selección en el carrito." },
  { n: "02", title: "Cotizá", text: "Generamos tu número de orden con el detalle de cada prenda." },
  { n: "03", title: "Confirmá", text: `Pegás el mensaje en el chat de @${SITE.instagram} y te respondemos ahí.` },
];

export function InstagramCta() {
  return (
    <section className="relative z-10 overflow-hidden bg-n-900 py-28 text-n-0 md:py-36">
      <div className="shell">
        <Reveal className="flex flex-col items-center text-center">
          <Monogram tone="ivory" className="w-14" />
          <p className="eyebrow mt-8 text-sand-300">Cómo comprar</p>
          <h2 className="mt-5 max-w-3xl font-serif text-[clamp(2.3rem,5vw,4.3rem)] leading-[1.04]">
            La casa atiende <span className="italic text-sand-200">en persona,</span> por mensaje directo.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1} className="h-full">
              <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-n-800 p-8">
                <span className="font-serif text-4xl text-sand-400">{s.n}</span>
                <p className="mt-6 font-serif text-2xl">{s.title}</p>
                <p className="mt-3 leading-relaxed text-n-300">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <Link href="/tienda" className="eyebrow rounded-full bg-n-0 px-8 py-4 text-n-900 transition-colors hover:bg-sand-200">
            Empezar mi selección
          </Link>
          <a
            href={instagramProfileUrl}
            target="_blank"
            rel="noreferrer"
            className="eyebrow inline-flex items-center gap-2 rounded-full bg-n-700 px-8 py-4 text-n-0 transition-colors hover:bg-n-600"
          >
            @{SITE.instagram} <ArrowUpRight className="size-4" strokeWidth={1.5} />
          </a>
        </Reveal>

        <p className="mx-auto mt-20 max-w-2xl text-center text-xs leading-relaxed text-n-500">
          The images presented are digital design concepts of our upcoming collection, currently in development. — Las imágenes presentadas son conceptos
          digitales de nuestra futura colección, actualmente en desarrollo.
        </p>
      </div>
    </section>
  );
}
