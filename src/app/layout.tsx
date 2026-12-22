import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import CookieConsent from "@/components/analytics/CookieConsent";
import ExperienceMotion from "@/components/ui/ExperienceMotion";
import { siteConfig } from "@/config/siteConfig";
import "./globals.css";
import "./editorial.css";
import "./capital.css";
import "./experience.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#EE3C06",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  alternates: { canonical: `${siteConfig.domain}/` },
  title: {
    default: "Préstamos con Garantía Hipotecaria | BREICORP CAPITAL",
    template: "%s | BREICORP CAPITAL",
  },
  description:
    "Conoce las soluciones de financiamiento con garantía hipotecaria de BREICORP CAPITAL. Solicita información y una evaluación personalizada en Perú.",
  authors: [{ name: siteConfig.legalEntity }],
  creator: "BREICORP CAPITAL",
  publisher: siteConfig.legalEntity,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: `${siteConfig.domain}/`,
    siteName: "BREICORP CAPITAL",
    title: "Préstamos con Garantía Hipotecaria | BREICORP CAPITAL",
    description:
      "Conoce las soluciones de financiamiento con garantía hipotecaria de BREICORP CAPITAL. Solicita información y una evaluación personalizada en Perú.",
    images: [
      {
        url: "/og-breicorp-capital.png",
        width: 1200,
        height: 630,
        alt: "BREICORP CAPITAL - Financiamiento y oportunidades de inversión",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Préstamos con Garantía Hipotecaria | BREICORP CAPITAL",
    description:
      "Conoce las soluciones de financiamiento con garantía hipotecaria de BREICORP CAPITAL. Solicita información y una evaluación personalizada en Perú.",
    images: ["/og-breicorp-capital.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "FinancialService"],
        "@id": `${siteConfig.domain}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalEntity,
        taxID: siteConfig.ruc,
        url: siteConfig.domain,
        sameAs: Object.values(siteConfig.socialLinks).map(({ url }) => url),
        logo: `${siteConfig.domain}/LOGOTIPO.webp`,
        image: `${siteConfig.domain}/og-breicorp-capital.png`,
        description: siteConfig.description,
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.whatsappDisplay,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Av. Tito Jaime 642",
          addressLocality: "Tingo María",
          addressRegion: "Huánuco",
          postalCode: "10131",
          addressCountry: "PE",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -9.2953,
          longitude: -75.9972,
        },
        areaServed: [
          {
            "@type": "Country",
            name: "Perú",
          },
          {
            "@type": "AdministrativeArea",
            name: "Huánuco",
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.domain}/#website`,
        name: siteConfig.name,
        url: siteConfig.domain,
        inLanguage: "es-PE",
        publisher: { "@id": `${siteConfig.domain}/#organization` },
      },
    ],
  };

  return (
    <html
      lang="es-PE"
      className={`${geistSans.variable} antialiased h-full`}
    >
      <body className="min-h-full flex flex-col bg-brand-paper text-brand-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {/* Encabezado fijo superior para escritorio y móvil */}
        <a href="#contenido" className="skip-content">Ir al contenido</a>
        <Header />
        <ExperienceMotion />

        {/* Contenido principal con espacio inferior reservado para la barra móvil */}
        <main id="contenido" className="flex-1" tabIndex={-1}>
          {children}
        </main>

        {/* Botón flotante accesible de WhatsApp adaptado a móvil y escritorio */}
        <FloatingWhatsApp />

        {/* Barra de navegación inferior exclusiva para móviles */}
        <MobileBottomNav />

        <CookieConsent />

        {/* Pie de página institucional */}
        <Footer />
      </body>
    </html>
  );
}
