import type { NextConfig } from "next";
import pkg from "./package.json";

/**
 * `STATIC_EXPORT=1 npm run build` genera una versión 100 % estática en /out
 * (sirve para vistas previas). Para Netlify o `npm run dev` no hace falta.
 */
const isExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  ...(isExport ? { output: "export" as const, trailingSlash: true } : {}),
  env: {
    NEXT_PUBLIC_APP_VERSION: pkg.version,
    NEXT_PUBLIC_LAST_UPDATE: process.env.LAST_UPDATE || new Date().toISOString(),
  },
};

export default nextConfig;
