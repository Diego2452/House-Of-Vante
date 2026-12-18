import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Monogram, Wordmark } from "@/components/ui/Brand";
import { ProWebCredit } from "@/components/ProWebCredit";
import { SITE, instagramProfileUrl } from "@/config/site";

const COLS = [
  {
    title: "Tienda",
    links: [
      { href: "/tienda", label: "Todo el Drop 001" },
      { href: "/tienda?linea=essentials", label: "Essentials" },
      { href: "/tienda?linea=active", label: "Active" },
      { href: "/tienda?linea=signature", label: "Signature" },
    ],
  },
  {
    title: "La casa",
    links: [
      { href: "/acerca", label: "Nuestra filosofía" },
      { href: "/acerca#equipo", label: "El equipo" },
      { href: "/favoritos", label: "Favoritos" },
      { href: "/cuenta", label: "Mi cuenta" },
    ],
  },
];

export function Footer() {
  const version = process.env.NEXT_PUBLIC_APP_VERSION ?? "1.0.0";
  const updatedIso = process.env.NEXT_PUBLIC_LAST_UPDATE;
  const updated = (updatedIso ? new Date(updatedIso) : new Date()).toLocaleDateString("es-CR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "America/Costa_Rica",
  });

  return (
    <footer className="relative z-10 bg-n-900 text-n-0">
      <div className="shell grid gap-12 pb-14 pt-20 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3" aria-label="VANTÉ — inicio">
            <Monogram tone="ivory" className="w-9" />
            <Wordmark tone="ivory" className="w-28" />
          </Link>
          <p className="mt-6 max-w-xs font-serif text-xl italic leading-snug text-n-200">{SITE.philosophy}</p>
          <p className="mt-8 text-xs text-n-400">© {new Date().getFullYear()} House of Vanté. {SITE.origin}</p>
        </div>

        {COLS.map((c) => (
          <div key={c.title}>
            <p className="eyebrow text-n-400">{c.title}</p>
            <ul className="mt-5 space-y-3">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-n-200 transition-colors hover:text-n-0">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="eyebrow text-n-400">Contacto</p>
          <p className="mt-5 text-sm leading-relaxed text-n-200">Las ventas y cotizaciones se atienden por mensaje directo.</p>
          <a
            href={instagramProfileUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-n-0 transition-colors hover:text-sand-300"
          >
            @{SITE.instagram}
            <ArrowUpRight className="size-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>

      <div className="shell pb-3">
        <ProWebCredit version={version} updated={updated} />
      </div>
    </footer>
  );
}
