/**
 * Configuración general del sitio. Todo lo que el cliente pueda querer cambiar
 * sin tocar componentes vive aquí.
 */
export const SITE = {
  name: "House of Vanté",
  brand: "VANTÉ",
  slogan: "Timeless by Design.",
  philosophy: "Excellence without excess.",
  origin: "Born in Costa Rica. Made for the world.",

  /** Cuenta de Instagram donde se cierran las ventas (sin @). */
  instagram: "house.of.vante",

  /**
   * Canal donde se envía la cotización.
   *  · "instagram": copia el mensaje y abre el chat directo (Instagram no permite texto precargado).
   *  · "whatsapp":  abre WhatsApp con el mensaje ya escrito (requiere `whatsapp`).
   */
  quoteChannel: "instagram" as "instagram" | "whatsapp",
  /** Número de WhatsApp en formato internacional sin "+" ni espacios, p. ej. "50688887777". */
  whatsapp: "",

  /** Prefijo del número de orden de cada cotización. */
  orderPrefix: "VNT",
} as const;

export const instagramProfileUrl = `https://www.instagram.com/${SITE.instagram}/`;
export const instagramDmUrl = `https://ig.me/m/${SITE.instagram}`;
