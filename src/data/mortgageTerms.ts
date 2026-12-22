export const mortgageTermsHref = "/prestamos-garantia-hipotecaria#montos-y-costos";

export const mortgageAmountRange = "Desde S/ 20.000 hasta S/ 1.000.000";
export const higherMortgageAmounts = "Los montos superiores a S/ 1.000.000 están sujetos a evaluación individual.";

export const mortgageInterestRates = [
  { amountRange: "Desde S/ 20.000 hasta menos de S/ 100.000", monthlyRate: "5 %" },
  { amountRange: "Desde S/ 100.000 en adelante", monthlyRate: "4 %" },
] as const;

export const mortgagePlacementCommission = "4 % del monto del crédito, en un solo pago";

export const mortgageCostsSummary = `${mortgageInterestRates
  .map(({ amountRange, monthlyRate }) => `${amountRange}, la tasa es del ${monthlyRate} mensual.`)
  .join(" ")} La comisión por colocación es del ${mortgagePlacementCommission}. ${higherMortgageAmounts} Toda operación está sujeta a evaluación y aprobación.`;

export const mortgageCreditReportPolicy =
  "BREICORP CAPITAL no consulta Infocorp ni el reporte de deudas de la SBS para evaluar estas solicitudes. La operación está sujeta a evaluación y aprobación.";
