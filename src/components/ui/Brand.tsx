import Image from "next/image";

type Tone = "obsidian" | "ivory";

/** Monograma original del fundador (con transparencia extraída). No se redibuja: regla de oro del brand book. */
export function Monogram({ tone = "obsidian", className = "", priority = false }: { tone?: Tone; className?: string; priority?: boolean }) {
  return (
    <Image
      src={`/images/brand/monogram-${tone}.png`}
      alt="Monograma VANTÉ"
      width={246}
      height={170}
      priority={priority}
      className={`h-auto select-none ${className}`}
      draggable={false}
    />
  );
}

/** Wordmark Modern (referencia raster del brand book). */
export function Wordmark({ tone = "obsidian", className = "", priority = false }: { tone?: Tone; className?: string; priority?: boolean }) {
  return (
    <Image
      src={`/images/brand/wordmark-${tone}.png`}
      alt="VANTÉ"
      width={634}
      height={89}
      priority={priority}
      className={`h-auto select-none ${className}`}
      draggable={false}
    />
  );
}
