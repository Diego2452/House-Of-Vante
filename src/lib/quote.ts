import { SITE, instagramDmUrl } from "@/config/site";
import { getProduct, formatPrice } from "@/data/products";
import type { CartItem, User } from "@/lib/store";

/** Texto de la cotización, listo para pegar en el chat. */
export function buildQuoteMessage(orderNumber: string, items: CartItem[], user: User) {
  const lines = items.map((it, i) => {
    const p = getProduct(it.slug);
    const color = p?.colors.find((c) => c.id === it.color)?.name ?? it.color;
    const price = p && p.price !== null ? ` · ${formatPrice(p.price * it.qty)}` : "";
    return `${i + 1}. ${p?.name ?? it.slug} — ${color} · Talla ${it.size} · x${it.qty}${price}`;
  });
  return [
    `Hola ${SITE.brand}, quiero cotizar este pedido.`,
    "",
    `Orden: ${orderNumber}`,
    `Cliente: ${user.name} · ${user.email}`,
    "",
    ...lines,
    "",
    "Enviado desde el sitio web de House of Vanté.",
  ].join("\n");
}

/** Copia texto al portapapeles con respaldo para navegadores viejos. */
export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

/** URL del canal donde se envía la cotización. */
export function quoteChannelUrl(message: string) {
  if (SITE.quoteChannel === "whatsapp" && SITE.whatsapp) {
    return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
  }
  return instagramDmUrl;
}
