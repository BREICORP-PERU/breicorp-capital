import React from "react";
import MotionSettings from "@/components/ui/MotionSettings";
import Link from "next/link";
import {
  MapPin,
  Mail,
  ShieldCheck,
  FileCheck2,
  Clock,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import BrandLogo from "@/components/ui/BrandLogo";
import { siteConfig, whatsappHref } from "@/config/siteConfig";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import CookieSettingsButton from "@/components/analytics/CookieSettingsButton";
import SocialIcon from "@/components/ui/SocialIcon";

const socialPlatforms = ["facebook", "instagram", "tiktok"] as const;

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="capital-footer bg-brand-black text-neutral-300 border-t border-neutral-800 pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] lg:pb-0">
      {/* Sección principal del Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Columna 1: Identidad y Misión (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <BrandLogo variant="light" size="lg" />

            <p className="text-sm leading-relaxed text-neutral-400 max-w-sm">
              <strong className="text-white">{siteConfig.legalEntity}</strong> intermedia y gestiona operaciones de financiamiento con garantía hipotecaria entre solicitantes e inversionistas privados.
            </p>
            <p className="text-xs text-neutral-400">RUC {siteConfig.ruc} · {siteConfig.address}</p>

            <div className="space-y-3 pt-2 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                <span>Atención en {siteConfig.locations.map((location) => location.city).join(" y ")}, Perú</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-orange shrink-0" />
                <span>{siteConfig.contact.schedule}</span>
              </div>
            </div>

            {/* Enlace institucional */}
            <div className="pt-2 border-t border-neutral-800/60 max-w-sm">
              <a
                href={siteConfig.institutionalSite.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 px-3.5 py-2 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 hover:text-white hover:border-neutral-700 hover:bg-neutral-800/80 transition-colors group"
              >
                <span>Sitio de <strong className="text-white font-semibold">{siteConfig.institutionalSite.name}</strong></span>
                <ExternalLink aria-hidden="true" className="w-3.5 h-3.5 text-neutral-400 group-hover:text-brand-orange transition-colors shrink-0" />
              </a>
            </div>
          </div>

          {/* Columna 2: Navegación Corporativa (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-widest border-b border-neutral-800 pb-2">
              Navegación
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/#inicio"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span className="text-brand-orange">›</span> Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/#soluciones"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span className="text-brand-orange">›</span> Soluciones de crédito
                </Link>
              </li>
              <li>
                <Link href="/prestamos-garantia-hipotecaria" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="text-brand-orange">›</span> Préstamos con garantía hipotecaria
                </Link>
              </li>
              <li>
                <a href="/prestamos-garantia-hipotecaria-tingo-maria#inicio-tingo-maria" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="text-brand-orange">›</span> Tingo María (Leoncio Prado)
                </a>
              </li>
              <li>
                <Link href="/financiamiento-empresarial" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <span className="text-brand-orange">›</span> Financiamiento empresarial
                </Link>
              </li>
              <li>
                <Link
                  href="/#como-funciona"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span className="text-brand-orange">›</span> ¿Cómo funciona?
                </Link>
              </li>
              <li>
                <Link
                  href="/#por-que-nosotros"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span className="text-brand-orange">›</span> ¿Por qué nosotros?
                </Link>
              </li>
              <li>
                <Link
                  href="/#quienes-somos"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span className="text-brand-orange">›</span> Quiénes somos
                </Link>
              </li>
              <li>
                <Link
                  href="/inversionistas"
                  className="text-brand-orange hover:text-[#B5904A] font-medium transition-colors flex items-center gap-1.5"
                >
                  <ArrowRight className="w-3.5 h-3.5" /> Red de Inversionistas
                </Link>
              </li>
              <li>
                <Link
                  href="/guias"
                  className="text-neutral-300 hover:text-brand-orange font-medium transition-colors flex items-center gap-1.5"
                >
                  <span className="text-brand-orange">›</span> Guías Financieras
                </Link>
              </li>
              <li>
                <Link
                  href="/#preguntas-frecuentes"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span className="text-brand-orange">›</span> Preguntas frecuentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Contacto Directo & Formalidad (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold text-white uppercase tracking-widest border-b border-neutral-800 pb-2">
              Atención y Consultas
            </h3>

            <p className="text-xs text-neutral-400">
              Inicia tu evaluación personalizada o consulta dudas sobre el proceso con nuestro equipo comercial.
            </p>

            <div className="space-y-3 pt-1">
              <a
                href={whatsappHref(siteConfig.contact.whatsappDefaultMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-[#EE3C06] transition-colors group"
              >
                <div className="w-8 h-8 rounded-md bg-white/10 flex items-center justify-center text-[#25D366]">
                  <WhatsAppIcon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-neutral-400">
                    WhatsApp Corporativo
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {siteConfig.contact.whatsappDisplay}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-3 p-3 rounded-lg bg-neutral-900 border border-neutral-800 hover:border-[#C6A15B] transition-colors group"
              >
                <div className="w-8 h-8 rounded-md bg-[#C6A15B]/10 flex items-center justify-center text-brand-orange group-hover:bg-[#C6A15B] group-hover:text-white transition-colors">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-neutral-400">
                    Correo publicado
                  </div>
                  <div className="text-sm font-semibold text-white break-all">
                    {siteConfig.contact.email}
                  </div>
                </div>
              </a>
            </div>

            <ul aria-label="Redes sociales de BREICORP CAPITAL" className="flex flex-wrap gap-3">
              {socialPlatforms.map((platform) => {
                const { name, url } = siteConfig.socialLinks[platform];
                return (
                  <li key={platform}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      className="inline-flex size-11 items-center justify-center rounded-lg border border-neutral-700 text-neutral-200 transition-colors hover:border-brand-orange hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <SocialIcon platform={platform} />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2 pt-2 text-[11px] text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-brand-orange" />
              <span>Garantías sujetas a evaluación y formalización contractual</span>
            </div>
          </div>
        </div>

        {/* Divisor */}
        <div className="my-10 border-t border-neutral-800/80" />

        {/* Nota legal explícita y obligatoria */}
        <div className="bg-neutral-900/90 rounded-xl p-5 border border-neutral-800 text-xs leading-relaxed text-neutral-400 space-y-2">
          <div className="flex items-center gap-2 text-white font-semibold uppercase tracking-wider text-[11px]">
            <FileCheck2 className="w-4 h-4 text-brand-orange" />
            Aviso Legal e Institucional
          </div>
          <p>{siteConfig.legalDisclaimer}</p>
        </div>

        {/* Barra inferior de derechos y enlaces legales */}
        <div className="mt-8 pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
          <div>
            © {currentYear} <span className="text-white font-medium">{siteConfig.legalEntity}</span> · Todos los derechos reservados.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
            <Link
              href="/politica-de-privacidad"
              className="hover:text-white transition-colors"
            >
              Política de privacidad
            </Link>
            <span className="text-neutral-700">•</span>
            <Link
              href="/terminos-y-condiciones"
              className="hover:text-white transition-colors"
            >
              Términos y condiciones
            </Link>
            <Link href="/politica-de-cookies" className="hover:text-white transition-colors">Política de cookies</Link>
            <CookieSettingsButton className="min-h-11 text-neutral-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" />
            <MotionSettings />
            <Link href="/politica-de-pagos-y-reembolsos" className="hover:text-white transition-colors">Pagos y reembolsos</Link>
            <a href={siteConfig.complaintsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Libro de reclamaciones</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

