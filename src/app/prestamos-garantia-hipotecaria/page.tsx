import type { Metadata } from "next";
import Link from "next/link";
import { ServiceDetail, ServiceHero } from "@/components/ui/ServicePage";
import ConsultationForm from "@/components/ui/ConsultationForm";
import RelatedServices from "@/components/ui/RelatedServices";
import { photos } from "@/data/photos";
import { higherMortgageAmounts, mortgageAmountRange, mortgageCreditReportPolicy } from "@/data/mortgageTerms";
import ServiceStructuredData from "@/components/seo/ServiceStructuredData";
import { siteConfig, whatsappHref } from "@/config/siteConfig";

const title = "Préstamos con Garantía Hipotecaria en Perú";
const description =
  "Consulta alternativas de financiamiento respaldadas por un inmueble inscrito en SUNARP. Conoce cómo BREICORP CAPITAL evalúa y formaliza cada operación.";
const url = `${siteConfig.domain}/prestamos-garantia-hipotecaria`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url,
    siteName: siteConfig.name,
    locale: "es_PE",
    type: "website",
    images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.name}`,
    description,
    images: [siteConfig.ogImage],
  },
};

export default function PrestamosGarantiaHipotecariaPage() {
  return (
    <>
      <ServiceStructuredData name={title} description={description} url={url} />
      <ServiceHero
        title="Préstamos con garantía hipotecaria"
        description="Tu propiedad te respalda. Nosotros conectamos las oportunidades. La aprobación y las condiciones dependen de la evaluación de cada caso."
        photo={photos.mortgageHome}
        formHref="#consulta-financiamiento"
        contact={whatsappHref("Hola BREICORP CAPITAL, deseo consultar sobre financiamiento con garantía hipotecaria.")}
      />
      <div className="site-shell service-details">
        <ServiceDetail id="requisitos-hipotecarios" title="¿Qué requisitos se evalúan?" photo={photos.property}>
          <p>Se requiere un inmueble con título inscrito en SUNARP y documentación para evaluar la solicitud.</p>
          <p>Se revisan la situación legal y registral, el valor del inmueble y la capacidad de pago del solicitante. Se evalúan casas, departamentos, locales comerciales y terrenos.</p>
          <p>{mortgageCreditReportPolicy}</p>
        </ServiceDetail>
        <section className="mortgage-costs space-y-4" aria-labelledby="montos-y-costos">
          <h2 id="montos-y-costos">¿Cuánto puedo solicitar y cuánto cuesta el préstamo?</h2>
          <p>{mortgageAmountRange}, sujeto a evaluación y aprobación. {higherMortgageAmounts}</p>
          <table className="mortgage-rate-table w-full border-collapse text-left text-sm sm:text-base">
            <caption className="pb-2 text-left font-semibold">Tasas de interés mensual por monto solicitado</caption>
            <thead className="bg-[var(--paper-deep)]">
              <tr>
                <th scope="col" className="px-3 py-2">Monto solicitado</th>
                <th scope="col" className="px-3 py-2">Interés mensual</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)] border-b border-[var(--line)]">
              <tr><td className="px-3 py-3">Desde S/ 20.000 y por debajo de S/ 30.000</td><td className="px-3 py-3 font-semibold">6 %</td></tr>
              <tr><td className="px-3 py-3">Desde S/ 30.000 hasta S/ 50.000, ambos incluidos</td><td className="px-3 py-3 font-semibold">5 %</td></tr>
              <tr><td className="px-3 py-3">Más de S/ 50.000 hasta S/ 1.000.000</td><td className="px-3 py-3 font-semibold">4 %</td></tr>
            </tbody>
          </table>
          <p><strong>Comisión por colocación:</strong> 5 % del monto del crédito, en un solo pago.</p>
          <p>La propuesta escrita identifica al prestamista e indica quién cobra la comisión, cuándo y cómo se paga, el costo total y los demás gastos aplicables. Para montos superiores a S/ 1.000.000, la tasa se indica en la propuesta individual.</p>
          <a className="inline-flex min-h-11 items-center font-semibold underline" href="#gastos-antes-de-firmar">Ver qué gastos revisar antes de firmar</a>
        </section>
        <section className="space-y-4" aria-labelledby="propiedad-del-inmueble">
          <h2 id="propiedad-del-inmueble">¿Qué pasa con mi inmueble al constituir la hipoteca?</h2>
          <p>El propietario conserva la titularidad y la posesión del inmueble al constituirse la hipoteca. El inmueble queda gravado a favor del acreedor como garantía del cumplimiento de la obligación.</p>
        </section>
        <section className="space-y-4" aria-labelledby="usos-del-prestamo">
          <h2 id="usos-del-prestamo">¿Para qué puedo usar el préstamo con garantía hipotecaria?</h2>
          <p>Puedes solicitarlo para ampliar tu negocio, comprar mercadería o equipos, invertir en nuevos proyectos, financiar capital de trabajo, consolidar obligaciones o atender necesidades personales. Cada solicitud está sujeta a evaluación y aprobación.</p>
        </section>
        <ServiceDetail id="proceso-hipotecario" title="Proceso de atención" photo={photos.documents}>
          <ol className="list-decimal pl-6 space-y-2 text-neutral-700">
            <li>Envía una consulta inicial por WhatsApp.</li>
            <li>El equipo revisa el perfil del solicitante y la viabilidad de la garantía.</li>
            <li>Si la operación avanza, se presentan las condiciones y se formaliza mediante los instrumentos contractuales y notariales correspondientes.</li>
          </ol>
          <p className="text-sm text-neutral-600">Enviar una consulta no implica aprobación ni desembolso.</p>
        </ServiceDetail>
        <ServiceDetail id="gastos-antes-de-firmar" title="¿Qué gastos debo revisar antes de firmar un préstamo con garantía hipotecaria?" photo={photos.conversation}>
          <p>Pide que la propuesta detalle el monto, la tasa, el plazo y los gastos aplicables a tu operación antes de asumir un compromiso.</p>
          <p>Si la propuesta contempla tasación, notaría o inscripción registral, confirma cuánto cuesta cada concepto, quién lo paga y cuándo corresponde pagarlo. Revisa que las condiciones acordadas figuren en los documentos del préstamo.</p>
          <Link className="inline-flex min-h-11 items-center font-semibold underline" href="/guias/requisitos-prestamo-garantia-hipotecaria-peru-sunarp">Ver el proceso de revisión y formalización</Link>
        </ServiceDetail>
        <section id="consulta-financiamiento" className="editorial-split financing-consultation" aria-labelledby="titulo-consulta-financiamiento">
          <div className="section-intro section-intro-inline">
            <h2 id="titulo-consulta-financiamiento">Solicita una evaluación</h2>
            <p>Indica el monto que necesitas y qué propiedad usarías como respaldo. Revisa tu consulta antes de enviarla por WhatsApp.</p>
          </div>
          <ConsultationForm purpose="financing" />
        </section>
        <section className="space-y-5" aria-labelledby="otros-servicios-hipotecarios">
          <h2 id="otros-servicios-hipotecarios">Explora otras opciones</h2>
          <RelatedServices links={["business","investment"]} />
        </section>
      </div>
    </>
  );
}
