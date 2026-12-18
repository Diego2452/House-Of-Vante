"use client";

import { Heart } from "lucide-react";
import { motion } from "motion/react";
import { useStore } from "@/lib/store";

export function LikeButton({ slug, size = "sm" }: { slug: string; size?: "sm" | "lg" }) {
  const { isLiked, toggleLike, ready } = useStore();
  const liked = ready && isLiked(slug);
  const dims = size === "lg" ? "size-12" : "size-9";
  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.86 }}
      onClick={() => toggleLike(slug)}
      aria-pressed={liked}
      aria-label={liked ? "Quitar de favoritos" : "Agregar a favoritos"}
      className={`grid ${dims} place-items-center rounded-full bg-n-0/90 text-n-900 backdrop-blur transition-colors hover:bg-n-0`}
    >
      <Heart className={size === "lg" ? "size-5" : "size-4"} strokeWidth={1.5} fill={liked ? "currentColor" : "none"} />
    </motion.button>
  );
}
