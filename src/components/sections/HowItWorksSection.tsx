import Button from "@/components/ui/Button";
import { photos } from "@/data/photos";
import IllustratedProcess from "@/components/ui/IllustratedProcess";
import { siteConfig, whatsappHref } from "@/config/siteConfig";

export default function HowItWorksSection() {
  return (
    <section id="como-funciona" className="editorial-section tone-sand process-section">
      <div className="site-shell">
        <div className="section-intro">
          <h2>De tu propiedad a nuevas oportunidades.</h2>
          <p>Consulta las etapas desde la evaluación hasta el desembolso, cuando corresponda.</p>
        </div>
        <IllustratedProcess label="Etapas del financiamiento" stages={[
          {
            id: "consulta-inicial",
            label: "Consulta inicial",
            title: "Cuéntanos qué financiamiento buscas",
            description: "El equipo te indicará qué información necesita para revisar la viabilidad preliminar de tu caso.",
            detail: "Primer contacto por WhatsApp",
            photo: photos.initialConsultation,
          },
          {
            id: "evaluacion-y-tasacion",
            label: "Evaluación y tasación",
            title: "Revisamos el inmueble y tu solicitud",
            description: "Se revisan los títulos registrales y, cuando corresponda, la situación legal y el valor comercial del inmueble antes de estructurar una propuesta.",
            detail: "El plazo depende de cada caso",
            photo: photos.property,
          },
          {
            id: "condiciones-del-financiamiento",
            label: "Presentación de condiciones",
            title: "Revisa la propuesta antes de decidir",
            description: "Si el caso avanza, la propuesta escrita identifica al prestamista y detalla el monto, el costo y los gastos aplicables.",
            photo: photos.conversation,
          },
          {
            id: "formalizacion-y-desembolso",
            label: "Formalización de la garantía",
            title: "Documenta las condiciones acordadas",
            description: "Si ambas partes aceptan y se cumplen los requisitos, se formalizan los documentos contractuales y notariales aplicables.",
            detail: "Inscripción registral cuando corresponda",
            photo: photos.documents,
          },
          {
            id: "desembolso-del-capital",
            label: "Desembolso del capital",
            title: "Recibe el capital según lo acordado",
            description: "El desembolso se realiza cuando se cumplen las condiciones pactadas para la operación.",
            photo: photos.business,
          },
        ]} />
        <div className="section-action">
          <p>Revisamos cada solicitud antes de presentar una propuesta.</p>
          <Button href={whatsappHref(siteConfig.contact.whatsappDefaultMessage)} isExternal>Iniciar consulta</Button>
        </div>
      </div>
    </section>
  );
}
