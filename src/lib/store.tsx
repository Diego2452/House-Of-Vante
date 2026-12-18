"use client";

/**
 * Estado del sitio: cuenta, carrito, favoritos y cotizaciones.
 *
 * ⚠️ DEMO SIN BACKEND. Todo se guarda en el navegador (localStorage):
 *   · Las cuentas solo existen en el navegador donde se crearon.
 *   · La contraseña se guarda con hash SHA-256 + sal, pero cualquiera con acceso
 *     al navegador puede ver o borrar los datos. No es seguridad real.
 *   · No hay recuperación de contraseña (haría falta un servidor de correo).
 * Cuando el cliente quiera cuentas reales, se reemplaza este archivo por un
 * proveedor como Supabase sin tocar el resto de la interfaz.
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { SITE } from "@/config/site";

/* ─────────── Tipos ─────────── */
export type User = { name: string; email: string; createdAt: string };
type StoredUser = User & { salt: string; hash: string };

export type CartItem = { slug: string; color: string; size: string; qty: number };

export type Quote = {
  number: string;
  createdAt: string;
  items: CartItem[];
  message: string;
};

type Ctx = {
  ready: boolean;
  user: User | null;
  register: (name: string, email: string, password: string) => Promise<string | null>;
  login: (email: string, password: string) => Promise<string | null>;
  logout: () => void;

  cart: CartItem[];
  cartCount: number;
  addToCart: (item: CartItem) => void;
  setQty: (index: number, qty: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;

  likes: string[];
  toggleLike: (slug: string) => void;
  isLiked: (slug: string) => boolean;

  quotes: Quote[];
  saveQuote: (q: Quote) => void;
};

const StoreContext = createContext<Ctx | null>(null);

/* ─────────── localStorage seguro (puede no existir o fallar) ─────────── */
const KEY = {
  users: "vante:users",
  session: "vante:session",
  cart: (owner: string) => `vante:cart:${owner}`,
  likes: (owner: string) => `vante:likes:${owner}`,
  quotes: (email: string) => `vante:quotes:${email}`,
};
function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* almacenamiento lleno o bloqueado: la sesión sigue en memoria */
  }
}
function remove(key: string) {
  try {
    window.localStorage.removeItem(key);
  } catch {}
}

/* ─────────── Hash de contraseña ─────────── */
async function hashPassword(password: string, salt: string) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  if (globalThis.crypto?.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
  }
  // Respaldo para contextos no seguros (http en red local): FNV-1a. Solo para la demo.
  let h = 0x811c9dc5;
  for (const b of data) h = Math.imul(h ^ b, 0x01000193);
  return (h >>> 0).toString(16);
}
const randomSalt = () => Math.random().toString(36).slice(2) + Date.now().toString(36);
const normalizeEmail = (e: string) => e.trim().toLowerCase();

/* ─────────── Número de orden ─────────── */
export function newOrderNumber(date = new Date()) {
  const y = String(date.getFullYear()).slice(2);
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "0");
  return `${SITE.orderPrefix}-${y}${m}${d}-${rand}`;
}

/* ─────────── Fusionar carritos (invitado → cuenta) ─────────── */
function mergeCarts(a: CartItem[], b: CartItem[]) {
  const out = a.map((i) => ({ ...i }));
  for (const it of b) {
    const hit = out.find((o) => o.slug === it.slug && o.color === it.color && o.size === it.size);
    if (hit) hit.qty = Math.min(hit.qty + it.qty, 10);
    else out.push({ ...it });
  }
  return out;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [likes, setLikes] = useState<string[]>([]);
  const [quotes, setQuotes] = useState<Quote[]>([]);

  const owner = user?.email ?? "guest";

  // Hidratación inicial
  useEffect(() => {
    const email = read<string | null>(KEY.session, null);
    const users = read<Record<string, StoredUser>>(KEY.users, {});
    const u = email ? users[email] : undefined;
    const who = u ? u.email : "guest";
    if (u) setUser({ name: u.name, email: u.email, createdAt: u.createdAt });
    setCart(read(KEY.cart(who), []));
    setLikes(read(KEY.likes(who), []));
    setQuotes(u ? read(KEY.quotes(u.email), []) : []);
    setReady(true);
  }, []);

  // Persistencia
  useEffect(() => {
    if (ready) write(KEY.cart(owner), cart);
  }, [cart, owner, ready]);
  useEffect(() => {
    if (ready) write(KEY.likes(owner), likes);
  }, [likes, owner, ready]);

  const enter = useCallback((u: StoredUser) => {
    // Al entrar, lo que el invitado tenía se suma a su cuenta
    const guestCart = read<CartItem[]>(KEY.cart("guest"), []);
    const guestLikes = read<string[]>(KEY.likes("guest"), []);
    const nextCart = mergeCarts(read<CartItem[]>(KEY.cart(u.email), []), guestCart);
    const nextLikes = Array.from(new Set([...read<string[]>(KEY.likes(u.email), []), ...guestLikes]));
    write(KEY.cart(u.email), nextCart);
    write(KEY.likes(u.email), nextLikes);
    remove(KEY.cart("guest"));
    remove(KEY.likes("guest"));
    write(KEY.session, u.email);
    setUser({ name: u.name, email: u.email, createdAt: u.createdAt });
    setCart(nextCart);
    setLikes(nextLikes);
    setQuotes(read(KEY.quotes(u.email), []));
  }, []);

  const register = useCallback(
    async (name: string, emailRaw: string, password: string) => {
      const email = normalizeEmail(emailRaw);
      if (name.trim().length < 2) return "Escribí tu nombre.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Ese correo no parece válido.";
      if (password.length < 6) return "La contraseña necesita al menos 6 caracteres.";
      const users = read<Record<string, StoredUser>>(KEY.users, {});
      if (users[email]) return "Ya existe una cuenta con ese correo en este navegador.";
      const salt = randomSalt();
      const stored: StoredUser = { name: name.trim(), email, createdAt: new Date().toISOString(), salt, hash: await hashPassword(password, salt) };
      users[email] = stored;
      write(KEY.users, users);
      enter(stored);
      return null;
    },
    [enter],
  );

  const login = useCallback(
    async (emailRaw: string, password: string) => {
      const email = normalizeEmail(emailRaw);
      const users = read<Record<string, StoredUser>>(KEY.users, {});
      const u = users[email];
      if (!u) return "No encontramos una cuenta con ese correo en este navegador.";
      if ((await hashPassword(password, u.salt)) !== u.hash) return "La contraseña no coincide.";
      enter(u);
      return null;
    },
    [enter],
  );

  const logout = useCallback(() => {
    remove(KEY.session);
    setUser(null);
    setCart(read(KEY.cart("guest"), []));
    setLikes(read(KEY.likes("guest"), []));
    setQuotes([]);
  }, []);

  const addToCart = useCallback((item: CartItem) => setCart((c) => mergeCarts(c, [item])), []);
  const setQty = useCallback(
    (index: number, qty: number) => setCart((c) => c.map((it, i) => (i === index ? { ...it, qty: Math.max(1, Math.min(10, qty)) } : it))),
    [],
  );
  const removeFromCart = useCallback((index: number) => setCart((c) => c.filter((_, i) => i !== index)), []);
  const clearCart = useCallback(() => setCart([]), []);

  const toggleLike = useCallback((slug: string) => setLikes((l) => (l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug])), []);
  const isLiked = useCallback((slug: string) => likes.includes(slug), [likes]);

  const saveQuote = useCallback(
    (q: Quote) => {
      if (!user) return;
      setQuotes((prev) => {
        const next = [q, ...prev].slice(0, 30);
        write(KEY.quotes(user.email), next);
        return next;
      });
    },
    [user],
  );

  const value = useMemo<Ctx>(
    () => ({
      ready,
      user,
      register,
      login,
      logout,
      cart,
      cartCount: cart.reduce((n, i) => n + i.qty, 0),
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      likes,
      toggleLike,
      isLiked,
      quotes,
      saveQuote,
    }),
    [ready, user, register, login, logout, cart, addToCart, setQty, removeFromCart, clearCart, likes, toggleLike, isLiked, quotes, saveQuote],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore debe usarse dentro de <StoreProvider>");
  return ctx;
}
