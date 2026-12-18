import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Monogram } from "@/components/ui/Brand";
import { SITE } from "@/config/site";

export const metadata: Metadata = { title: "La casa" };

const PILLARS = [
  ["V", "Vision", "Diseñar con perspectiva y construir a largo plazo."],
  ["A", "Authenticity", "Mantener una voz propia; evitar copiar tendencias."],
  ["N", "Nobility", "Actuar con integridad, respeto y transparencia."],
  ["T", "Timelessness", "Priorizar siluetas, colores y decisiones que perduren."],
  ["É", "Excellence", "Validar cada material, acabado y experiencia antes de prometer."],
];

/** Equipo. Para agregar el nombre de la diseñadora, cambiá `name` en la segunda entrada. */
const TEAM = [
  { initials: "AM", name: "Andrés Moya", role: "Fundador", text: "Creador de la idea y de la filosofía VANTÉ." },
  { initials: "DM", name: "Diseño y comunicación", role: "Diseño gráfico · Publicidad · Redes", text: "Identidad visual, campañas y la voz de la casa en redes sociales." },
  { initials: "DV", name: "Diego Vargas", role: "Diseño y desarrollo web · ProWeb Solutions", text: "Diseño, desarrollo y mantenimiento del sitio de House of Vanté." },
];

export default function AcercaPage() {
  return (
    <>
      <PageHeader eyebrow="La casa" title="Excellence" italic="without excess.">
        VANTÉ es el nombre de la marca. House of Vanté es el universo que reúne sus líneas, su filosofía y su comunidad. Nace en Costa Rica con una visión
        internacional.
      </PageHeader>

      {/* Manifiesto */}
      <section className="bg-n-900 py-28 text-n-0 md:py-36">
        <div className="shell grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <p className="eyebrow text-sand-300">Manifiesto</p>
            <p className="mt-8 font-serif text-[clamp(2rem,4vw,3.4rem)] leading-[1.1]">
              We believe true elegance needs no attention, confidence needs no approval, and excellence needs no excess.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="space-y-6 text-lg leading-relaxed text-n-300">
            <p>
              VANTÉ es más que lo que vestís. Es quien elegís llegar a ser. Basada en cinco principios — visión, autenticidad, nobleza, atemporalidad y
              excelencia —, representa un estilo de vida definido por la intención.
            </p>
            <p>
              Creemos que la verdadera elegancia no necesita llamar la atención, la confianza no necesita aprobación y la excelencia no necesita excesos.
              Desde los esenciales del día a día hasta las prendas deportivas, cada pieza busca acompañar tu evolución sin perder tu esencia.
            </p>
            <p className="font-serif text-2xl italic text-sand-200">Nacida en Costa Rica. Creada para el mundo.</p>
          </Reveal>
        </div>
      </section>

      {/* Misión, visión, propósito */}
      <section className="py-28">
        <div className="shell grid gap-4 md:grid-cols-3">
          {[
            ["Misión", "Crear prendas y accesorios contemporáneos que combinen simplicidad, calidad e individualidad, acompañando a las personas en su evolución cotidiana y deportiva con diseño intencional y una elegancia discreta."],
            ["Visión", "Consolidar VANTÉ como una casa de moda costarricense reconocida internacionalmente por su identidad atemporal, sus acabados y la coherencia entre lo que comunica y lo que entrega."],
            ["Propósito", "Inspirar a las personas a convertirse en su mejor versión sin perder su esencia."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-sand-100 p-8">
                <p className="eyebrow text-sand-500">{t}</p>
                <p className="mt-6 font-serif text-xl leading-snug text-n-800">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Valores */}
      <section className="pb-28">
        <div className="shell">
          <Reveal>
            <h2 className="font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] text-n-900">
              Valores <span className="italic text-n-500">en acción.</span>
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PILLARS.map(([l, t, d], i) => (
              <Reveal key={l} delay={i * 0.06} className="h-full">
                <li className="flex h-full flex-col rounded-[var(--radius-card)] bg-n-100 p-7">
                  <span className="font-serif text-6xl text-sand-400">{l}</span>
                  <p className="mt-4 font-serif text-2xl text-n-900">{t}</p>
                  <p className="mt-3 text-sm leading-relaxed text-n-600">{d}</p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Origen + empaque */}
      <section className="bg-sand-100 py-28">
        <div className="shell grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <div className="relative aspect-square overflow-hidden rounded-[var(--radius-card)] bg-sand-200">
              <Image src="/images/editorial/campaign-grid.jpg" alt="Campaña Drop 001: Essential Tee, Performance Tee y gorras" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow text-sand-500">DROP 001 — The Origin</p>
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05] text-n-900">
              Tres líneas, <span className="italic">una misma filosofía.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-n-600">
              <strong className="font-bold text-n-800">Essentials</strong> para el día a día, <strong className="font-bold text-n-800">Active</strong> para
              entrenar con intención y <strong className="font-bold text-n-800">Signature</strong> para los detalles que llevan la firma de la casa.
            </p>
            <p className="mt-6 text-sm italic text-n-500">
              Las imágenes son conceptos digitales de la colección, actualmente en desarrollo. A medida que existan muestras, se reemplazarán por fotografías
              reales.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Equipo */}
      <section id="equipo" className="scroll-mt-24 py-28">
        <div className="shell">
          <Reveal>
            <p className="eyebrow text-sand-500">El equipo</p>
            <h2 className="mt-5 font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] text-n-900">
              Las personas <span className="italic text-n-500">detrás de la casa.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {TEAM.map((m, i) => (
              <Reveal key={m.initials} delay={i * 0.08} className="h-full">
                <div className="flex h-full flex-col rounded-[var(--radius-card)] bg-n-100 p-8">
                  <span className="grid size-16 place-items-center rounded-full bg-n-900 font-serif text-xl text-n-0">{m.initials}</span>
                  <p className="mt-8 font-serif text-2xl text-n-900">{m.name}</p>
                  <p className="eyebrow mt-2 text-[0.6rem] text-sand-500">{m.role}</p>
                  <p className="mt-4 leading-relaxed text-n-600">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-20 flex flex-col items-center text-center">
            <Monogram className="w-12" />
            <p className="mt-6 font-serif text-2xl italic text-n-600">{SITE.slogan}</p>
          </div>
        </div>
      </section>
    </>
  );
}
