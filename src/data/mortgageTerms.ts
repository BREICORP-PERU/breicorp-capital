export const mortgageTermsHref = "/prestamos-garantia-hipotecaria#montos-y-costos";

export const MORTGAGE_MIN_AMOUNT = 20_000;
export const MORTGAGE_MAX_AMOUNT = 1_000_000;
export const MORTGAGE_DEFAULT_AMOUNT = 150_000;
export const MORTGAGE_LOWER_RATE_THRESHOLD = 100_000;
export const MORTGAGE_RATE_BELOW_THRESHOLD = 0.05;
export const MORTGAGE_RATE_FROM_THRESHOLD = 0.04;
export const MORTGAGE_PLACEMENT_COMMISSION_RATE = 0.04;
export const MORTGAGE_NOTARY_FEE_PEN = 680;
export const MORTGAGE_TERMS_MONTHS = [12, 24] as const;

export type MortgageTermMonths = (typeof MORTGAGE_TERMS_MONTHS)[number];

export interface MortgageSimulation {
  amount: number;
  termMonths: MortgageTermMonths;
  monthlyRate: number;
  monthlyRatePercent: number;
  monthlyInterest: number;
  totalInterest: number;
  placementCommissionRate: number;
  placementCommissionPercent: number;
  placementCommission: number;
  notaryFee: number;
  finalCapitalRepayment: number;
  exceedsStandardMax: boolean;
}

const round2 = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

export function calculateMortgageProposal(
  amount: number,
  termMonths: MortgageTermMonths,
): MortgageSimulation {
  const safeAmount = Math.max(MORTGAGE_MIN_AMOUNT, round2(amount));
  const monthlyRate =
    safeAmount >= MORTGAGE_LOWER_RATE_THRESHOLD
      ? MORTGAGE_RATE_FROM_THRESHOLD
      : MORTGAGE_RATE_BELOW_THRESHOLD;
  const placementCommissionRate = monthlyRate;
  const monthlyInterest = round2(safeAmount * monthlyRate);
  const placementCommission = round2(safeAmount * placementCommissionRate);

  return {
    amount: safeAmount,
    termMonths,
    monthlyRate,
    monthlyRatePercent: monthlyRate * 100,
    monthlyInterest,
    totalInterest: round2(monthlyInterest * termMonths),
    placementCommissionRate,
    placementCommissionPercent: placementCommissionRate * 100,
    placementCommission,
    notaryFee: MORTGAGE_NOTARY_FEE_PEN,
    finalCapitalRepayment: safeAmount,
    exceedsStandardMax: safeAmount > MORTGAGE_MAX_AMOUNT,
  };
}

export function formatPEN(value: number): string {
  return `S/ ${value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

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
