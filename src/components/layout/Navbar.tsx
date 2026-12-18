"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, ShoppingBag, User, X } from "lucide-react";
import { Monogram, Wordmark } from "@/components/ui/Brand";
import { useStore } from "@/lib/store";

const LINKS = [
  { href: "/tienda", label: "Tienda" },
  { href: "/tienda?linea=essentials", label: "Essentials" },
  { href: "/tienda?linea=active", label: "Active" },
  { href: "/tienda?linea=signature", label: "Signature" },
  { href: "/acerca", label: "La casa" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, likes, user, ready } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter] duration-500 ${
          scrolled || open ? "bg-n-0/85 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <nav className="shell flex h-16 items-center justify-between gap-6 lg:h-20">
          <Link href="/" aria-label="VANTÉ — inicio" className="flex items-center gap-3">
            <Monogram className="w-8 lg:w-9" priority />
            <Wordmark className="hidden w-24 sm:block lg:w-28" priority />
          </Link>

          <ul className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="eyebrow text-n-600 transition-colors hover:text-n-900">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1">
            <IconLink href="/cuenta" label={user ? `Cuenta de ${user.name}` : "Iniciar sesión"}>
              <User className="size-[18px]" strokeWidth={1.4} />
            </IconLink>
            <IconLink href="/favoritos" label="Favoritos" count={ready ? likes.length : 0}>
              <Heart className="size-[18px]" strokeWidth={1.4} />
            </IconLink>
            <IconLink href="/carrito" label="Carrito" count={ready ? cartCount : 0}>
              <ShoppingBag className="size-[18px]" strokeWidth={1.4} />
            </IconLink>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
              className="grid size-10 place-items-center rounded-full text-n-900 lg:hidden"
            >
              {open ? <X className="size-5" strokeWidth={1.4} /> : <Menu className="size-5" strokeWidth={1.4} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-40 bg-n-0 pt-24 lg:hidden"
          >
            <ul className="shell flex flex-col gap-2">
              {LINKS.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link href={l.href} className="block py-3 font-serif text-4xl text-n-900">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <p className="shell eyebrow mt-12 text-n-400">Timeless by Design.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function IconLink({ href, label, count, children }: { href: string; label: string; count?: number; children: React.ReactNode }) {
  return (
    <Link href={href} aria-label={label} className="relative grid size-10 place-items-center rounded-full text-n-900 transition-colors hover:bg-n-100">
      {children}
      {!!count && (
        <span className="absolute right-0.5 top-0.5 grid min-w-4 place-items-center rounded-full bg-n-900 px-1 text-[0.6rem] font-bold leading-4 text-n-0">
          {count}
        </span>
      )}
    </Link>
  );
}
