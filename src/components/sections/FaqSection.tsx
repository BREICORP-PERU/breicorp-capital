import Accordion, { type AccordionItemData } from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import EditorialImage from "@/components/ui/EditorialImage";
import FAQStructuredData from "@/components/seo/FAQStructuredData";
import { photos } from "@/data/photos";
import { higherMortgageAmounts, mortgageAmountRange, mortgageCostsSummary, mortgageCreditReportPolicy } from "@/data/mortgageTerms";
import { siteConfig, whatsappHref } from "@/config/siteConfig";

export default function FaqSection() {
  const faqData: AccordionItemData[] = [
    {
      id: "faq-1",
      question: "¿Qué monto puedo solicitar?",
      answer:
        `${mortgageAmountRange}, sujeto a evaluación. ${higherMortgageAmounts} El monto aprobado depende de la capacidad de pago y la valoración del inmueble.`,
    },
    {
      id: "tasas-y-comision",
      question: "¿Cuáles son las tasas de interés y la comisión del préstamo con garantía hipotecaria?",
      answer: mortgageCostsSummary,
    },
    {
      id: "faq-2",
      question: "¿Puedo solicitar una evaluación si estoy reportado en Infocorp o en la SBS?",
      answer: `Sí. ${mortgageCreditReportPolicy}`,
    },
    {
      id: "faq-3",
      question: "¿Qué tipo de inmuebles son admitidos para evaluación?",
      answer:
        "Se evalúan casas, departamentos, locales comerciales y terrenos con partida registral inscrita en SUNARP a nombre del solicitante o garante en la región.",
    },
    {
      id: "faq-4",
      question: "¿Cuánto tiempo toma la respuesta de evaluación?",
      answer:
        "El plazo depende de la información recibida y de la evaluación de cada caso. Nuestro equipo te indicará los siguientes pasos al atender tu consulta.",
    },
    {
      id: "faq-5",
      question: "¿Cómo se formaliza y garantiza la operación?",
      answer:
        "Si una operación avanza, sus condiciones y garantías se documentan en los instrumentos contractuales y notariales que correspondan. La consulta inicial no garantiza su aprobación.",
    },
    {
      id: "costos-y-capital",
      question: "¿Cómo se pagan los intereses y cuándo se devuelve el capital?",
      answer: "La propuesta de cada operación establece la tasa, los gastos y el calendario. En una modalidad con pagos mensuales solo de intereses, esos pagos no reducen el capital. El principal se devuelve según las condiciones pactadas.",
    },
    {
      id: "riesgo-inversion",
      question: "¿Qué debo considerar antes de invertir?",
      answer: "Revisa las condiciones de cada operación, la situación del inmueble y los riesgos de incumplimiento. La garantía hipotecaria no asegura la recuperación del capital ni el rendimiento.",
    },
  ];

  const whatsappUrl = whatsappHref(siteConfig.contact.whatsappDefaultMessage);

  return (
    <section id="preguntas-frecuentes" className="editorial-section">
      <FAQStructuredData items={faqData} />
      <div className="site-shell editorial-split items-start">
        <div className="section-intro section-intro-inline">
          <h2>Preguntas frecuentes</h2>
          <p>Lo que necesitas saber antes de solicitar una evaluación.</p>
          <EditorialImage photo={photos.documents} className="mt-5" />
          <Button href={whatsappUrl} isExternal variant="outline" className="mt-4">Consultar con un asesor</Button>
        </div>
        <Accordion items={faqData} defaultOpenId="faq-1" />
      </div>
    </section>
  );
}
