"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogOut } from "lucide-react";
import { useStore } from "@/lib/store";
import { getProduct } from "@/data/products";
import { PageHeader } from "@/components/ui/PageHeader";
import { Monogram } from "@/components/ui/Brand";

export function AccountView() {
  const { user, ready } = useStore();
  if (!ready) return <div className="h-screen" />;
  return user ? <Dashboard /> : <AuthForms />;
}

function AuthForms() {
  const { login, register } = useStore();
  const router = useRouter();
  const params = useSearchParams();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    const err =
      mode === "login"
        ? await login(String(f.get("email")), String(f.get("password")))
        : await register(String(f.get("name")), String(f.get("email")), String(f.get("password")));
    setBusy(false);
    if (err) setError(err);
    else if (params.get("volver") === "carrito") router.push("/carrito");
  };

  return (
    <section className="shell grid min-h-[100svh] items-center gap-12 pb-24 pt-32 lg:grid-cols-2">
      <div className="hidden lg:block">
        <Monogram className="w-16" />
        <p className="mt-10 font-serif text-6xl leading-[1.02] text-n-900">
          Your essence.
          <br />
          <span className="italic text-n-500">Your evolution.</span>
        </p>
        <p className="mt-8 max-w-sm leading-relaxed text-n-600">Con tu cuenta guardás favoritos, armás tu carrito y llevás el historial de tus cotizaciones.</p>
      </div>

      <div className="w-full max-w-md justify-self-center rounded-[var(--radius-card)] bg-n-100 p-8 md:p-10 lg:justify-self-end">
        <div className="flex rounded-full bg-n-200 p-1">
          {(["login", "register"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setError(null);
              }}
              className={`eyebrow relative flex-1 rounded-full py-3 text-[0.62rem] transition-colors ${mode === m ? "text-n-0" : "text-n-600"}`}
            >
              {mode === m && <motion.span layoutId="auth-tab" className="absolute inset-0 rounded-full bg-n-900" transition={{ type: "spring", bounce: 0.15, duration: 0.5 }} />}
              <span className="relative">{m === "login" ? "Iniciar sesión" : "Crear cuenta"}</span>
            </button>
          ))}
        </div>

        <form onSubmit={onSubmit} className="mt-8 space-y-4" noValidate>
          <AnimatePresence initial={false}>
            {mode === "register" && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                <Field name="name" label="Nombre" autoComplete="name" />
              </motion.div>
            )}
          </AnimatePresence>
          <Field name="email" label="Correo electrónico" type="email" autoComplete="email" />
          <Field name="password" label="Contraseña" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} />

          {error && <p className="text-sm text-olive-300">{error}</p>}

          <button
            type="submit"
            disabled={busy}
            className="eyebrow mt-2 w-full rounded-full bg-n-900 py-4 text-n-0 transition-colors hover:bg-n-700 disabled:opacity-50"
          >
            {mode === "login" ? "Entrar" : "Crear mi cuenta"}
          </button>
        </form>

        <p className="mt-6 text-xs leading-relaxed text-n-500">
          Versión de demostración: la cuenta se guarda solo en este navegador y no hay recuperación de contraseña por correo.
        </p>
      </div>
    </section>
  );
}

function Field({ name, label, type = "text", autoComplete }: { name: string; label: string; type?: string; autoComplete?: string }) {
  return (
    <label className="block">
      <span className="eyebrow text-[0.6rem] text-n-500">{label}</span>
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        required
        className="mt-2 block w-full rounded-xl bg-n-0 px-4 py-3.5 text-n-900 outline-none transition-shadow placeholder:text-n-300 focus:ring-1 focus:ring-n-900"
      />
    </label>
  );
}

function Dashboard() {
  const { user, logout, quotes, likes, cartCount } = useStore();
  const fmt = (iso: string) =>
    new Date(iso).toLocaleDateString("es-CR", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

  return (
    <>
      <PageHeader eyebrow="Mi cuenta" title={`Hola, ${user!.name.split(" ")[0]}.`}>
        {user!.email}
      </PageHeader>
      <section className="shell pb-28">
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="Favoritos" value={likes.length} href="/favoritos" />
          <Stat label="En el carrito" value={cartCount} href="/carrito" />
          <Stat label="Cotizaciones" value={quotes.length} />
        </div>

        <h2 className="mt-16 font-serif text-3xl text-n-900">Historial de cotizaciones</h2>
        {quotes.length === 0 ? (
          <p className="mt-6 text-n-500">Todavía no has generado cotizaciones.</p>
        ) : (
          <ul className="mt-6 space-y-3">
            {quotes.map((q) => (
              <li key={q.number} className="rounded-[var(--radius-card)] bg-n-100 p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <p className="font-serif text-2xl text-n-900">{q.number}</p>
                  <p className="text-sm text-n-500">{fmt(q.createdAt)}</p>
                </div>
                <p className="mt-2 text-sm text-n-600">
                  {q.items.map((it) => `${getProduct(it.slug)?.name ?? it.slug} ×${it.qty}`).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        )}

        <button type="button" onClick={logout} className="eyebrow mt-14 inline-flex items-center gap-2 text-n-500 hover:text-n-900">
          <LogOut className="size-4" strokeWidth={1.5} /> Cerrar sesión
        </button>
      </section>
    </>
  );
}

function Stat({ label, value, href }: { label: string; value: number; href?: string }) {
  const body = (
    <div className="h-full rounded-[var(--radius-card)] bg-n-100 p-7 transition-colors hover:bg-n-200">
      <p className="eyebrow text-[0.6rem] text-n-400">{label}</p>
      <p className="mt-3 font-serif text-5xl text-n-900">{value}</p>
    </div>
  );
  return href ? <Link href={href}>{body}</Link> : body;
}
