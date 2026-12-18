import type { Metadata, Viewport } from "next";
import "@fontsource/lato/300.css";
import "@fontsource/lato/400.css";
import "@fontsource/lato/700.css";
import "@fontsource-variable/eb-garamond";
import "@fontsource-variable/eb-garamond/wght-italic.css";
import "@fontsource-variable/montserrat";
import "./globals.css";
import { StoreProvider } from "@/lib/store";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { PearlTexture } from "@/components/fx/PearlTexture";

export const metadata: Metadata = {
  title: { default: "VANTÉ — Timeless by Design.", template: "%s · VANTÉ" },
  description:
    "House of Vanté: prendas y accesorios contemporáneos que combinan simplicidad, calidad e individualidad. Born in Costa Rica. Made for the world.",
  // Favicon dinámico: monograma obsidiana con tema claro, marfil con tema oscuro
  icons: {
    icon: [
      { url: "/images/brand/favicon-light.png", type: "image/png", sizes: "256x256", media: "(prefers-color-scheme: light)" },
      { url: "/images/brand/favicon-dark.png", type: "image/png", sizes: "256x256", media: "(prefers-color-scheme: dark)" },
    ],
  },
  openGraph: {
    title: "VANTÉ — Timeless by Design.",
    description: "Excellence without excess. Born in Costa Rica. Made for the world.",
    images: ["/images/editorial/packaging.jpg"],
    locale: "es_CR",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#f8f7f2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <StoreProvider>
          <SmoothScroll />
          <PearlTexture />
          <Navbar />
          <main className="relative z-[1]">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
