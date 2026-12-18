import Link from "next/link";
import { Monogram } from "@/components/ui/Brand";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80svh] flex-col items-center justify-center pt-24 text-center">
      <Monogram className="w-14" />
      <h1 className="mt-10 font-serif text-6xl text-n-900">
        Esta página <span className="italic text-n-500">no existe.</span>
      </h1>
      <Link href="/" className="eyebrow mt-10 rounded-full bg-n-900 px-8 py-4 text-n-0 hover:bg-n-700">
        Volver al inicio
      </Link>
    </section>
  );
}
