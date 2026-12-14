import { ArrowUpRight, Building2, FileCheck2, MapPin } from "lucide-react";
import Link from "next/link";
import { mortgageAmountRange, mortgageTermsHref } from "@/data/mortgageTerms";
import Button from "@/components/ui/Button";
import EditorialImage from "@/components/ui/EditorialImage";
import { photos } from "@/data/photos";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { siteConfig, whatsappHref } from "@/config/siteConfig";

export default function HeroSection() {
  return (
    <section id="inicio" className="home-hero">
      <div className="site-shell">
        <div className="hero-grid">
          <div className="hero-copy">
            <h1><span>Tu patrimonio.</span><span>Tu próximo gran paso.</span></h1>
            <p>Transformamos el valor de tu propiedad en oportunidades de financiamiento e inversión con garantía hipotecaria.</p>
            <div className="action-row">
              <Button
                href={whatsappHref(siteConfig.contact.whatsappDefaultMessage)}
                isExternal
                size="lg"
                icon={<WhatsAppIcon className="size-5" />}
                iconPosition="left"
              >
                Solicita tu evaluación
              </Button>
              <Button href="/inversionistas" prefetch={false} variant="outline-light" size="lg" icon={<ArrowUpRight className="size-4" />}>
                Quiero invertir
              </Button>
            </div>
          </div>
          <figure className="hero-figure">
            <div className="hero-frame">
              <EditorialImage
                photo={photos.house}
                className="hero-photo"
                sizes="100vw"
                preload
                quality={65}
                mobileAvif="/images/portada-movil.avif"
              />
            </div>
            <figcaption><Link href="/prestamos-garantia-hipotecaria-tingo-maria#inicio-tingo-maria" prefetch={false}><MapPin className="size-4 text-brand-orange" aria-hidden="true" /> Atención en Tingo María y Huánuco</Link></figcaption>
          </figure>
        </div>
        <ul className="site-shell trust-strip" aria-label="Condiciones generales">
          <li><Building2 className="size-5" aria-hidden="true" /> Inmueble inscrito en SUNARP</li>
          <li><FileCheck2 className="size-5" aria-hidden="true" /> Formalización por escritura pública</li>
          <li><Link className="inline-flex min-h-11 items-center underline underline-offset-4" href={mortgageTermsHref} prefetch={false}>{mortgageAmountRange}</Link></li>
        </ul>
      </div>
    </section>
  );
}
