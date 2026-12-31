/**
 * Configuración centralizada de BREICORP CAPITAL
 * Toda la información de contacto, enlaces y parámetros institucionales
 * se gestionan en este archivo para evitar duplicidad y facilitar actualizaciones.
 */

const legalEntity = "BREICORP CAPITAL E.I.R.L.";
const officeHours = {
  weekdays: "8:30 a.m. – 6:30 p.m.",
  saturday: "9:00 a.m. – 1:00 p.m.",
};

export const siteConfig = {
  name: "BREICORP CAPITAL",
  legalEntity,
  ruc: "20616643623",
  address: "Av. Tito Jaime 642, Tingo María, Huánuco, Perú",
  postalCode: "10131",
  officeMap: {
    url: "https://maps.app.goo.gl/zySCzaKuabXhkKfE8",
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3937.4134412019735!2d-76.00023999999999!3d-9.2965849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91a6419defc0774f%3A0x395ce970d8127a92!2sBREICORP%20E.I.R.L.!5e0!3m2!1ses-419!2spe!4v1798389706541!5m2!1ses-419!2spe",
  },
  geo: {
    latitude: -9.2953,
    longitude: -75.9972,
  },
  tagline: "El capital que necesitas, con el respaldo de tu propiedad.",
  description:
    "Soluciones de financiamiento y oportunidades de inversión con respaldo inmobiliario en Perú, sujetas a evaluación.",
  domain: "https://www.breicorpcapital.pe",
  ogImage: "https://www.breicorpcapital.pe/og-breicorp-capital.png",
  institutionalSite: { name: "BREICORP E.I.R.L.", url: "https://breicorp.com.pe" },
  complaintsUrl: "https://breicorpperu.breicorp.pe/reclamos",
  socialLinks: {
    facebook: { name: "Facebook", url: "https://www.facebook.com/people/Breicorp-Capital/100090810292909/" },
    instagram: { name: "Instagram", url: "https://www.instagram.com/breicorpcapital/" },
    tiktok: { name: "TikTok", url: "https://www.tiktok.com/@breicorp.capital" },
  },

  // Ubicación inicial
  locations: [
    { city: "Tingo María", region: "Huánuco", label: "Tingo María, Huánuco" },
    { city: "Huánuco", region: "Huánuco", label: "Huánuco, Perú" },
  ],

  // Parámetros de financiamiento
  financing: {
    maxAmountText: "Determinado mediante evaluación",
    termText: "Sujeto a evaluación y formalización",
    guaranteeText: "Inmueble inscrito en SUNARP a nombre del solicitante",
    targetAudience: "Empresarios, comerciantes y trabajadores independientes",
  },

  // Datos de contacto oficiales y referenciales de la empresa
  contact: {
    // Número oficial de WhatsApp de BREICORP CAPITAL
    whatsappRaw: "51948261382",
    whatsappDisplay: "+51 948 261 382",
    whatsappDefaultMessage:
      "Hola BREICORP CAPITAL, deseo información sobre un crédito o financiamiento. Por favor, indíquenme los siguientes pasos.",
    whatsappInvestorsMessage:
      "Hola BREICORP CAPITAL, deseo información sobre las modalidades y condiciones de participación para inversionistas.",

    // Correo corporativo
    email: "administracion@breicorp.com.pe",

    // Horarios de atención referenciales
    officeHours,
    schedule: `Lunes a Viernes: ${officeHours.weekdays} | Sábados: ${officeHours.saturday}`,
  },

  // Enlaces de navegación comercial
  navLinks: [
    { name: "Inicio", href: "/#inicio" },
    { name: "Financiamiento", href: "/#soluciones" },
    { name: "Simulador", href: "/#simulador" },
    { name: "¿Cómo funciona?", href: "/#como-funciona" },
    { name: "Guías", href: "/guias" },
    { name: "Quiénes somos", href: "/#quienes-somos" },
    { name: "Inversiones", href: "/inversionistas" },
    { name: "Preguntas", href: "/#preguntas-frecuentes" },
    { name: "Contacto", href: "/#contacto" },
  ],

  // Descargo legal corporativo
  legalDisclaimer:
    `${legalEntity} gestiona e intermedia operaciones de financiamiento privado con garantía hipotecaria. Cada operación está sujeta a evaluación, disponibilidad de capital y formalización contractual. Este sitio no ofrece depósitos ni presenta a BREICORP CAPITAL como entidad bancaria.`,
};

export type SiteConfig = typeof siteConfig;

export function whatsappHref(message?: string): string {
  if (!message || message.trim() === "") {
    return `https://wa.me/${siteConfig.contact.whatsappRaw}`;
  }
  return `https://wa.me/${siteConfig.contact.whatsappRaw}?text=${encodeURIComponent(message.trim())}`;
}

export function creditWhatsAppMessage(data: {
  fullName: string;
  phone: string;
  city: string;
  requestedAmount: number;
  financingType: string;
  financingPurpose: string;
}): string {
  return `Hola, deseo recibir información sobre un crédito BREICORP CAPITAL.

Nombre: ${data.fullName.trim()}
Celular: ${data.phone.trim()}
Ciudad: ${data.city}
Monto solicitado: S/ ${data.requestedAmount.toLocaleString("es-PE")}
Tipo de financiamiento: ${data.financingType}
Finalidad: ${data.financingPurpose}

Quedo atento a la información y evaluación correspondiente.`;
}

export function borrowerSimulationWhatsAppMessage(data: {
  amountText: string;
  monthlyRatePercent: number;
  monthlyInterestText: string;
  totalInterestText: string;
  termMonths: number;
  placementCommissionPercent: number;
  placementCommissionText: string;
  notaryFeeText: string;
  exceedsStandardMax?: boolean;
}): string {
  return `Hola BREICORP CAPITAL, realicé una simulación en la web y deseo evaluar esta propuesta:

Monto del préstamo: ${data.amountText}
Tasa de interés: ${data.monthlyRatePercent}% mensual (fija)
Cuota de interés mensual: ${data.monthlyInterestText}
Plazo: ${data.termMonths} meses (capital al vencimiento)
Total de intereses en ${data.termMonths} meses: ${data.totalInterestText}
Comisión de colocación (${data.placementCommissionPercent}%, pago único): ${data.placementCommissionText}
Gastos notariales de hipoteca (sujeto a confirmación notarial): ${data.notaryFeeText}${data.exceedsStandardMax ? "\nNota: Monto superior a S/ 1,000,000.00, sujeto a evaluación individual." : ""}

Quedo atento a los requisitos y siguientes pasos.`;
}

export function investorWhatsAppMessage(data: {
  fullName: string;
  phone: string;
  email: string;
  investmentAmount: number;
}): string {
  return `Hola, estoy interesado en conocer las oportunidades de inversión de BREICORP CAPITAL.

Nombre: ${data.fullName.trim()}
Celular: ${data.phone.trim()}
Correo: ${data.email.trim() || "No indicado"}
Monto aproximado de inversión: S/ ${data.investmentAmount.toLocaleString("es-PE")}

Deseo recibir información sobre las modalidades y condiciones de participación.`;
}

