import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Button from "@/components/ui/Button";
import EditorialImage from "@/components/ui/EditorialImage";
import { photos } from "@/data/photos";
import { whatsappHref } from "@/config/siteConfig";

const services = [
  {
    type: "Financiamiento",
    title: "El capital que necesitas para crecer.",
    action: "Ver financiamiento hipotecario",
    description: "Usa un inmueble inscrito en SUNARP como respaldo para solicitar financiamiento. El monto y las condiciones dependen de la evaluación.",
    href: "/prestamos-garantia-hipotecaria",
    photo: photos.mortgageHome,
    message: "Hola BREICORP CAPITAL, deseo consultar sobre un Crédito con Garantía Hipotecaria.",
  },
  {
    type: "Inversiones",
    title: "Haz que tu capital encuentre nuevas oportunidades.",
    action: "Conocer oportunidades",
    description: "Conoce cómo participar en operaciones privadas con respaldo inmobiliario, sujetas a disponibilidad y evaluación.",
    href: "/inversionistas",
    photo: photos.investment,
  },
];

export default function ServicesSection() {
  return (
    <section id="soluciones" className="editorial-section">
      <div className="site-shell">
        <span id="creditos" className="block" />
        <div className="section-intro">
          <h2>Dos caminos, nuevas oportunidades.</h2>
        </div>
        <div className="capital-paths">
          {services.map((service) => (
            <article className="capital-path" key={service.href}>
              <Link className="capital-path-photo" href={service.href} aria-label={service.action} transitionTypes={["glass"]} data-pond>
                <EditorialImage photo={service.photo} decorative sizes="(min-width: 1440px) 685px, (min-width: 768px) 50vw, 92vw" quality={65} />
              </Link>
              <div className="capital-path-copy">
                <p className="capital-path-type">{service.type}</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <Button href={service.href} variant={service.message ? "outline" : "outline-light"} icon={<ArrowUpRight size={17} />}>{service.action}</Button>
                {service.message && <Button href={whatsappHref(service.message)} isExternal>Solicitar financiamiento</Button>}
              </div>
            </article>
          ))}
        </div>
        <Link className="capital-business-link" href="/financiamiento-empresarial" transitionTypes={["glass"]}>
          <EditorialImage photo={photos.business} decorative sizes="(min-width: 1200px) 144px, (min-width: 534px) 12vw, 64px" quality={65} />
          <span><strong>Financiamiento empresarial</strong><span>Capital de trabajo, mercadería y equipos.</span></span>
          <ArrowUpRight size={22} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
