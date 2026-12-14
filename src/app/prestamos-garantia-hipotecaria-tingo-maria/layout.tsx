import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteConfig } from "@/config/siteConfig";

const title = "Préstamos en Tingo María | BREICORP CAPITAL";
const description =
  "Solicita una evaluación para un préstamo con garantía hipotecaria en Tingo María. Atención en Av. Tito Jaime 642, Leoncio Prado.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: [
    "préstamos garantía hipotecaria Tingo María",
    "crédito hipotecario Tingo María",
    "financiamiento MYPE Leoncio Prado",
    "BREICORP CAPITAL Tingo María",
    "préstamo con propiedad Tingo María",
    "SUNARP Tingo María",
    "financiamiento privado Huánuco",
    "crédito para comerciantes Tingo María",
    "préstamo garantía inmobiliaria Rupa-Rupa",
  ],
  alternates: {
    canonical: `${siteConfig.domain}/prestamos-garantia-hipotecaria-tingo-maria`,
  },
  openGraph: {
    title,
    description,
    url: `${siteConfig.domain}/prestamos-garantia-hipotecaria-tingo-maria`,
    siteName: siteConfig.name,
    locale: "es_PE",
    type: "website",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "BREICORP CAPITAL - Financiamiento con Garantía Hipotecaria en Tingo María",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TingoMariaLayout({ children }: { children: ReactNode }) {
  return children;
}
