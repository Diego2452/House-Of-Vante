"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { TopoCanvas } from "@/components/fx/TopoCanvas";

/* ─────────── Datos de ProWeb (no cambian entre clientes) ─────────── */
const PROWEB = {
  nombre: "ProWebSolutions",
  url: "https://prowebsolutionscr.com",
  /** ← CAMBIAR por las siglas del cliente: MAY = Mayresa, DHS = Dino Hot Sauces, CAR = ConstruxionARQ… */
  siglasCliente: "VNT",
} as const;

/** El sello siempre usa Montserrat, sin importar la fuente del sitio (importar @fontsource-variable/montserrat). */
const FUENTE = '"Montserrat Variable", "Montserrat", ui-sans-serif, system-ui, sans-serif';

/* ─────────── Estilos del sello ───────────
 * Estado normal = OSCURO (igual que prowebsolutionscr.com). SIN borde, sin anillo y sin sombra:
 * el sello se separa del footer solo por color de fondo.
 *
 * Adaptar al cliente: usá SOLO neutros de la paleta 10-5-5 de ese sitio (nada fuera de paleta).
 *  · card  → el neutro más oscuro (n-900). Si el footer del cliente ya es de ese neutro, usá el siguiente (n-800)
 *            para que el sello se distinga por color.
 *  · veil  → el mismo neutro oscuro de `card`, en rgb (13 13 13 = #0D0D0D de Mayresa).
 *  · n-0 / n-900 de los textos → el neutro más claro / más oscuro de la paleta del sitio.
 * Los estados cambian con `data-on` (hover o foco): `group-data-[on=true]:` = estado activo. */
const ESTILOS = {
  card: "bg-n-800",
  capaTopo: "opacity-0 transition-opacity duration-700 group-data-[on=true]:opacity-100",
  velo:
    "bg-[radial-gradient(40%_140%_at_50%_50%,rgb(35_34_32/0.9),rgb(35_34_32/0.5))] opacity-0 transition-opacity duration-500 group-data-[on=true]:opacity-100",
  insignia:
    "bg-n-0/6 text-n-0/70 transition-colors duration-500 group-data-[on=true]:bg-n-0 group-data-[on=true]:text-n-800",
  titulo: "text-n-0/40 transition-colors duration-500 group-data-[on=true]:text-n-0/75",
  codigo: "text-n-0/20 transition-colors duration-500 group-data-[on=true]:text-n-0/45",
  texto: "text-n-0/18 transition-colors duration-500 group-data-[on=true]:text-n-0/40",
  logo: "opacity-25 transition-opacity duration-500 group-data-[on=true]:opacity-90",
  credito: "text-n-0/22 transition-colors duration-500 group-data-[on=true]:text-n-0/45",
  creditoMarca: "text-n-0/40 transition-colors duration-500 group-data-[on=true]:text-n-0/85",
  chip: "bg-n-0/4 transition-colors duration-500 group-data-[on=true]:bg-n-0/8",
  chipClave: "text-n-0/18 transition-colors duration-500 group-data-[on=true]:text-n-0/35",
  chipValor: "text-n-0/35 transition-colors duration-500 group-data-[on=true]:text-n-0/70",
} as const;

/**
 * Sello de calidad de ProWeb Solutions. Medidas, texto y anatomía: ver SKILL.md (sección 2).
 * Se monta SIEMPRE así, al final del <footer>:  <div className="shell pb-3"><ProWebCredit version={v} updated={d} /></div>
 */
export function ProWebCredit({ version, updated }: { version: string; updated: string }) {
  const [on, setOn] = useState(false);
  const codigo = `PWS-${PROWEB.siglasCliente}-${version.replace(/\./g, "")}`;

  return (
    <div
      id="pws-credit"
      data-on={on}
      onMouseEnter={() => setOn(true)}
      onMouseLeave={() => setOn(false)}
      onFocus={() => setOn(true)}
      onBlur={() => setOn(false)}
      style={{ fontFamily: FUENTE }}
      className={`group relative isolate cursor-default overflow-hidden rounded-[var(--radius-card)] ${ESTILOS.card}`}
    >
      {/* Mapa topográfico animado + velo (solo visibles en hover/foco) */}
      <div className={`absolute inset-0 -z-10 ${ESTILOS.capaTopo}`}>
        <TopoCanvas active={on} />
      </div>
      <div className={`absolute inset-0 -z-10 ${ESTILOS.velo}`} />

      <div className="grid items-center gap-5 px-5 py-6 text-center md:grid-cols-[1fr_auto_1fr] md:gap-8 md:px-8 md:text-left">
        {/* Izquierda: insignia + certificado */}
        <div className="flex flex-col items-center gap-3 md:flex-row md:justify-start">
          <span className={`grid size-11 shrink-0 place-items-center rounded-full ${ESTILOS.insignia}`}>
            <BadgeCheck className="size-[22px]" />
          </span>
          <span className="max-w-sm">
            <span className={`block text-[0.68rem] font-extrabold uppercase tracking-[0.22em] ${ESTILOS.titulo}`}>
              Certificado de calidad ProWeb{" "}
              <span className={`whitespace-nowrap font-bold tracking-[0.12em] ${ESTILOS.codigo}`}>N.º {codigo}</span>
            </span>
            <span className={`mt-0.5 block text-[0.6rem] leading-snug ${ESTILOS.texto}`}>
              Sitio creado y mantenido bajo los propios estándares de diseño, calidad de software, perfeccionismo y atención al detalle de ProWeb Solutions.
            </span>
          </span>
        </div>

        {/* Centro: logo (176×56) */}
        <a href={PROWEB.url} target="_blank" rel="noreferrer" aria-label="ProWeb Solutions" className="relative mx-auto block h-14 w-44">
          <Image src="/proweb/LogoWhite.png" alt="ProWeb Solutions" fill sizes="176px" unoptimized className={`object-contain ${ESTILOS.logo}`} />
        </a>

        {/* Derecha: crédito + versión y última modificación */}
        <div className="flex flex-col items-center gap-2 md:items-end md:text-right">
          <a href={PROWEB.url} target="_blank" rel="noreferrer" className={`group/l inline-flex items-center gap-1.5 text-xs ${ESTILOS.credito}`}>
            Diseño y desarrollo por
            <strong className={`font-bold ${ESTILOS.creditoMarca}`}>{PROWEB.nombre}</strong>
            <ArrowUpRight className="size-3.5 transition group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5" />
          </a>
          <dl className="flex flex-wrap justify-center gap-1 text-[0.52rem] font-bold uppercase tracking-[0.14em] md:justify-end">
            {[
              ["Versión", `v${version}`],
              ["Última modificación", updated],
            ].map(([k, v]) => (
              <div key={k} className={`flex gap-1.5 rounded px-2 py-0.5 ${ESTILOS.chip}`}>
                <dt className={ESTILOS.chipClave}>{k}</dt>
                <dd className={`tabular-nums ${ESTILOS.chipValor}`}>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
