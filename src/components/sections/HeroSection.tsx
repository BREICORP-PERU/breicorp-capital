import { ArrowUpRight, Building2, FileCheck2, MapPin } from "lucide-react";
import Link from "next/link";
import { mortgageAmountRange, mortgageTermsHref } from "@/data/mortgageTerms";
import Button from "@/components/ui/Button";
import EditorialImage from "@/components/ui/EditorialImage";
import HeroVideo from "@/components/ui/HeroVideo";
import { photos } from "@/data/photos";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteConfig, whatsappHref } from "@/config/siteConfig";

export default function HeroSection() {
  return (
    <section id="inicio" className="home-hero">
      <div className="site-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1>Financiamiento con respaldo inmobiliario.</h1>
            <p>Obtén liquidez para capital de trabajo, consolidación o expansión. Evaluamos tu caso con el respaldo de un inmueble inscrito en SUNARP.</p>
            <div className="action-row">
              <Button
                href={whatsappHref(siteConfig.contact.whatsappDefaultMessage)}
                isExternal
                size="lg"
                icon={<WhatsAppIcon className="size-5" />}
                iconPosition="left"
              >
                Solicitar evaluación
              </Button>
              <Button href="/inversionistas" variant="outline" size="lg" icon={<ArrowUpRight className="size-4" />}>
                Quiero invertir
              </Button>
            </div>
          </div>
          <figure className="hero-figure">
            <HeroVideo src="/videos/portada.mp4" title="Vivienda con respaldo inmobiliario">
              <EditorialImage
                photo={photos.house}
                className="hero-photo"
                sizes="(min-width: 1440px) 656px, (min-width: 1024px) 50vw, 92vw"
                preload
              />
            </HeroVideo>
            <figcaption><MapPin className="size-4 text-brand-orange" aria-hidden="true" /> Atención en Tingo María y Huánuco</figcaption>
          </figure>
        </div>
        <ul className="trust-strip" aria-label="Condiciones generales">
          <li><Building2 className="size-5" aria-hidden="true" /> Inmueble inscrito en SUNARP</li>
          <li><FileCheck2 className="size-5" aria-hidden="true" /> Formalización por escritura pública</li>
          <li><Link className="inline-flex min-h-11 items-center underline underline-offset-4" href={mortgageTermsHref}>{mortgageAmountRange}</Link></li>
        </ul>
      </div>
    </section>
  );
}
