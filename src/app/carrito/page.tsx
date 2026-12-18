"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Minus, Plus, X } from "lucide-react";
import { getProduct, formatPrice, CONCEPT_NOTE } from "@/data/products";
import { SITE } from "@/config/site";
import { newOrderNumber, useStore } from "@/lib/store";
import { buildQuoteMessage, copyText, quoteChannelUrl } from "@/lib/quote";
import { PageHeader } from "@/components/ui/PageHeader";

type Done = { number: string; message: string; copied: boolean };

export default function CarritoPage() {
  const { cart, ready, user, setQty, removeFromCart, clearCart, saveQuote } = useStore();
  const [done, setDone] = useState<Done | null>(null);

  const known = cart.map((it, index) => ({ it, index, p: getProduct(it.slug) })).filter((r) => r.p);
  const allPriced = known.every((r) => r.p!.price !== null);
  const total = allPriced ? known.reduce((n, r) => n + r.p!.price! * r.it.qty, 0) : null;

  const onQuote = async () => {
    if (!user || cart.length === 0) return;
    const number = newOrderNumber();
    const message = buildQuoteMessage(number, cart, user);
    // La copia arranca dentro del clic (con la página enfocada) y el chat se abre en el mismo clic,
    // para que el navegador no bloquee ninguna de las dos. Si algo falla, el modal ofrece ambos botones.
    const copying = copyText(message);
    window.open(quoteChannelUrl(message), "_blank", "noopener");
    const copied = await copying;
    saveQuote({ number, createdAt: new Date().toISOString(), items: cart, message });
    clearCart();
    setDone({ number, message, copied });
  };

  return (
    <>
      <PageHeader eyebrow="Carrito" title="Tu" italic="selección.">
        Armá tu pedido aquí y cotizalo por Instagram. No se cobra nada en el sitio: el pago y la entrega se coordinan por mensaje.
      </PageHeader>

      <section className="shell grid gap-10 pb-28 lg:grid-cols-[1.5fr_1fr]">
        <div>
          {ready && known.length === 0 && (
            <div className="rounded-[var(--radius-card)] bg-n-100 px-8 py-20 text-center">
              <p className="font-serif text-3xl italic text-n-600">Tu carrito está vacío.</p>
              <Link href="/tienda" className="eyebrow mt-8 inline-block rounded-full bg-n-900 px-8 py-4 text-n-0 hover:bg-n-700">
                Explorar la tienda
              </Link>
            </div>
          )}

          <ul className="space-y-3">
            <AnimatePresence initial={false}>
              {known.map(({ it, index, p }) => {
                const color = p!.colors.find((c) => c.id === it.color) ?? p!.colors[0];
                return (
                  <motion.li
                    key={`${it.slug}-${it.color}-${it.size}`}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-[88px_1fr_auto] items-center gap-5 rounded-[var(--radius-card)] bg-n-100 p-3 pr-5 sm:grid-cols-[110px_1fr_auto]"
                  >
                    <Link href={`/producto/${p!.slug}?color=${color.id}`} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-n-200">
                      <Image src={color.images[0]} alt={p!.name} fill sizes="110px" className="object-cover" />
                    </Link>
                    <div className="min-w-0">
                      <p className="font-serif text-xl leading-tight text-n-900">{p!.name}</p>
                      <p className="mt-1 text-sm text-n-500">
                        {color.name} · Talla {it.size}
                      </p>
                      <div className="mt-3 inline-flex items-center rounded-full bg-n-0">
                        <button type="button" aria-label="Menos" onClick={() => setQty(index, it.qty - 1)} className="grid size-9 place-items-center text-n-700">
                          <Minus className="size-3.5" strokeWidth={1.5} />
                        </button>
                        <span className="w-5 text-center text-sm tabular-nums">{it.qty}</span>
                        <button type="button" aria-label="Más" onClick={() => setQty(index, it.qty + 1)} className="grid size-9 place-items-center text-n-700">
                          <Plus className="size-3.5" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-4 self-stretch py-2">
                      <button type="button" onClick={() => removeFromCart(index)} aria-label={`Quitar ${p!.name}`} className="text-n-400 hover:text-n-900">
                        <X className="size-4" strokeWidth={1.5} />
                      </button>
                      <p className="mt-auto text-right text-sm text-n-600">{p!.price === null ? "A cotizar" : formatPrice(p!.price * it.qty)}</p>
                    </div>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ul>
        </div>

        {/* Resumen */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[var(--radius-card)] bg-n-900 p-8 text-n-0">
            <p className="eyebrow text-sand-300">Resumen</p>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-n-300">Piezas</dt>
                <dd className="tabular-nums">{known.reduce((n, r) => n + r.it.qty, 0)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-n-300">Total</dt>
                <dd>{total === null ? "Se confirma al cotizar" : formatPrice(total)}</dd>
              </div>
            </dl>

            {user ? (
              <>
                <p className="mt-8 text-sm leading-relaxed text-n-300">
                  La cotización sale a nombre de <span className="text-n-0">{user.name}</span> ({user.email}).
                </p>
                <button
                  type="button"
                  disabled={known.length === 0}
                  onClick={onQuote}
                  className="eyebrow mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-n-0 px-6 py-4 text-n-900 transition-colors hover:bg-sand-200 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Cotizar por {SITE.quoteChannel === "whatsapp" ? "WhatsApp" : "Instagram"} <ArrowUpRight className="size-4" strokeWidth={1.5} />
                </button>
                <p className="mt-4 text-xs leading-relaxed text-n-400">
                  Generamos tu número de orden, copiamos el mensaje y abrimos el chat con @{SITE.instagram}. Solo tenés que pegarlo y enviarlo.
                </p>
              </>
            ) : (
              <>
                <p className="mt-8 text-sm leading-relaxed text-n-300">Para cotizar necesitás una cuenta: así la orden queda asociada a tu correo.</p>
                <Link
                  href="/cuenta?volver=carrito"
                  className="eyebrow mt-6 flex w-full items-center justify-center rounded-full bg-n-0 px-6 py-4 text-n-900 transition-colors hover:bg-sand-200"
                >
                  Iniciar sesión o crear cuenta
                </Link>
              </>
            )}
          </div>
          <p className="mt-4 px-2 text-xs italic text-n-400">{CONCEPT_NOTE}</p>
        </aside>
      </section>

      <AnimatePresence>{done && <QuoteModal done={done} onClose={() => setDone(null)} />}</AnimatePresence>
    </>
  );
}

function QuoteModal({ done, onClose }: { done: Done; onClose: () => void }) {
  const [copied, setCopied] = useState(done.copied);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] grid place-items-center bg-n-900/60 p-5 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-title"
        className="w-full max-w-lg rounded-[var(--radius-card)] bg-n-0 p-8"
      >
        <p className="eyebrow text-sand-500">Cotización generada</p>
        <h2 id="quote-title" className="mt-3 font-serif text-4xl text-n-900">
          {done.number}
        </h2>
        <ol className="mt-6 space-y-2 text-n-700">
          <li>1. {copied ? "Ya copiamos el mensaje." : "Copiá el mensaje con el botón de abajo."}</li>
          <li>2. En el chat de @{SITE.instagram}, pegalo y envialo.</li>
          <li>3. Te respondemos por ahí con disponibilidad, precio y entrega.</li>
        </ol>
        <pre className="mt-6 max-h-48 overflow-auto whitespace-pre-wrap rounded-xl bg-n-100 p-4 font-sans text-xs leading-relaxed text-n-700">{done.message}</pre>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={async () => setCopied(await copyText(done.message))}
            className="eyebrow inline-flex items-center gap-2 rounded-full bg-n-100 px-6 py-3.5 text-n-900 hover:bg-n-200"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" strokeWidth={1.5} />} {copied ? "Copiado" : "Copiar mensaje"}
          </button>
          <a
            href={quoteChannelUrl(done.message)}
            target="_blank"
            rel="noreferrer"
            className="eyebrow inline-flex items-center gap-2 rounded-full bg-n-900 px-6 py-3.5 text-n-0 hover:bg-n-700"
          >
            Abrir el chat <ArrowUpRight className="size-4" strokeWidth={1.5} />
          </a>
        </div>
        <button type="button" onClick={onClose} className="eyebrow mt-6 text-[0.6rem] text-n-400 hover:text-n-900">
          Cerrar
        </button>
      </motion.div>
    </motion.div>
  );
}
