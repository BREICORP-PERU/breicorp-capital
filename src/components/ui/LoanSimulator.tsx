"use client";

import { useId, useMemo, useState, type ChangeEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowUpRight, Info } from "lucide-react";
import Button from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { borrowerSimulationWhatsAppMessage, whatsappHref } from "@/config/siteConfig";
import {
  MORTGAGE_DEFAULT_AMOUNT,
  MORTGAGE_LOWER_RATE_THRESHOLD,
  MORTGAGE_MAX_AMOUNT,
  MORTGAGE_MIN_AMOUNT,
  MORTGAGE_TERMS_MONTHS,
  calculateMortgageProposal,
  formatPEN,
  mortgageTermsHref,
  type MortgageTermMonths,
} from "@/data/mortgageTerms";

const PRESET_AMOUNTS = [50_000, 100_000, 150_000, 300_000, 500_000] as const;
const SLIDER_STEP = 5_000;

function formatInputAmount(value: number): string {
  return value.toLocaleString("en-US", {
    maximumFractionDigits: 2,
  });
}

function parseInputAmount(raw: string): number {
  const cleaned = raw.replace(/[^0-9.,]/g, "").replace(/,/g, "");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
}

export default function LoanSimulator() {
  const amountId = useId();
  const rangeId = useId();
  const helpId = useId();
  const termLabelId = useId();

  const [amount, setAmount] = useState<number>(MORTGAGE_DEFAULT_AMOUNT);
  const [amountText, setAmountText] = useState<string>(formatInputAmount(MORTGAGE_DEFAULT_AMOUNT));
  const [termMonths, setTermMonths] = useState<MortgageTermMonths>(12);

  const isBelowMin = amount < MORTGAGE_MIN_AMOUNT;
  const effectiveAmount = isBelowMin ? MORTGAGE_MIN_AMOUNT : amount;

  const proposal = useMemo(
    () => calculateMortgageProposal(effectiveAmount, termMonths),
    [effectiveAmount, termMonths],
  );

  const sliderValue = Math.min(Math.max(effectiveAmount, MORTGAGE_MIN_AMOUNT), MORTGAGE_MAX_AMOUNT);
  const sliderProgress =
    ((sliderValue - MORTGAGE_MIN_AMOUNT) / (MORTGAGE_MAX_AMOUNT - MORTGAGE_MIN_AMOUNT)) * 100;

  const amountFormatted = formatPEN(proposal.amount);
  const monthlyInterestFormatted = formatPEN(proposal.monthlyInterest);
  const totalInterestFormatted = formatPEN(proposal.totalInterest);
  const commissionFormatted = formatPEN(proposal.placementCommission);
  const notaryFormatted = formatPEN(proposal.notaryFee);
  const finalCapitalFormatted = formatPEN(proposal.finalCapitalRepayment);

  const whatsappUrl = useMemo(
    () =>
      whatsappHref(
        borrowerSimulationWhatsAppMessage({
          amountText: amountFormatted,
          monthlyRatePercent: proposal.monthlyRatePercent,
          monthlyInterestText: monthlyInterestFormatted,
          totalInterestText: totalInterestFormatted,
          termMonths: proposal.termMonths,
          placementCommissionText: commissionFormatted,
          notaryFeeText: notaryFormatted,
          exceedsStandardMax: proposal.exceedsStandardMax,
        }),
      ),
    [
      amountFormatted,
      commissionFormatted,
      monthlyInterestFormatted,
      notaryFormatted,
      proposal.exceedsStandardMax,
      proposal.monthlyRatePercent,
      proposal.termMonths,
      totalInterestFormatted,
    ],
  );

  function handleAmountInput(event: ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value;
    setAmountText(raw);
    const parsed = parseInputAmount(raw);
    setAmount(parsed);
  }

  function handleAmountBlur() {
    if (!Number.isFinite(amount) || amount <= 0) {
      setAmount(MORTGAGE_MIN_AMOUNT);
      setAmountText(formatInputAmount(MORTGAGE_MIN_AMOUNT));
      return;
    }
    if (amount < MORTGAGE_MIN_AMOUNT) {
      setAmount(MORTGAGE_MIN_AMOUNT);
      setAmountText(formatInputAmount(MORTGAGE_MIN_AMOUNT));
      return;
    }
    const rounded = Math.round(amount * 100) / 100;
    setAmount(rounded);
    setAmountText(formatInputAmount(rounded));
  }

  function handleRangeChange(event: ChangeEvent<HTMLInputElement>) {
    const next = Number(event.target.value);
    setAmount(next);
    setAmountText(formatInputAmount(next));
  }

  function selectPreset(value: number) {
    setAmount(value);
    setAmountText(formatInputAmount(value));
  }

  const isLowerRateTier = effectiveAmount >= MORTGAGE_LOWER_RATE_THRESHOLD;

  return (
    <div className="simulator-grid">
      {/* Panel de controles */}
      <div className="simulator-controls">
        <div className="simulator-field">
          <label htmlFor={amountId} className="simulator-label">
            ¿Cuánto financiamiento necesitas?
          </label>
          <div className="simulator-input-wrap" data-invalid={isBelowMin || undefined}>
            <span className="simulator-currency" aria-hidden="true">
              S/
            </span>
            <input
              id={amountId}
              type="text"
              inputMode="decimal"
              value={amountText}
              onChange={handleAmountInput}
              onBlur={handleAmountBlur}
              aria-describedby={helpId}
              aria-invalid={isBelowMin || undefined}
              placeholder="150,000"
              className="simulator-number-input"
            />
          </div>

          <div className="simulator-range-block">
            <input
              id={rangeId}
              type="range"
              min={MORTGAGE_MIN_AMOUNT}
              max={MORTGAGE_MAX_AMOUNT}
              step={SLIDER_STEP}
              value={sliderValue}
              onChange={handleRangeChange}
              aria-label="Seleccionar monto del préstamo"
              className="simulator-range"
              style={{ "--slider-progress": `${sliderProgress}%` } as React.CSSProperties}
            />
            <div className="simulator-range-labels" aria-hidden="true">
              <span>S/ 20,000</span>
              <span>S/ 100,000</span>
              <span>S/ 1,000,000</span>
            </div>
          </div>

          <div className="simulator-presets" role="group" aria-label="Montos de referencia">
            {PRESET_AMOUNTS.map((preset) => {
              const active = proposal.amount === preset && !isBelowMin;
              return (
                <button
                  key={preset}
                  type="button"
                  className="simulator-preset-btn"
                  aria-pressed={active}
                  onClick={() => selectPreset(preset)}
                >
                  S/ {preset.toLocaleString("en-US")}
                </button>
              );
            })}
          </div>

          <div id={helpId} className="simulator-feedback">
            {isBelowMin ? (
              <p className="simulator-notice simulator-notice-warn" role="alert">
                <AlertCircle size={16} aria-hidden="true" />
                <span>
                  El monto mínimo es <strong>S/ 20,000.00</strong>. La propuesta se muestra usando el mínimo referencial.
                </span>
              </p>
            ) : proposal.exceedsStandardMax ? (
              <p className="simulator-notice simulator-notice-info" role="status">
                <Info size={16} aria-hidden="true" />
                <span>
                  Los montos superiores a <strong>S/ 1,000,000.00</strong> están sujetos a evaluación individual.
                </span>
              </p>
            ) : (
              <p className="simulator-help">
                Rango estándar desde S/ 20,000 hasta S/ 1,000,000. Montos superiores sujetos a evaluación.
              </p>
            )}
          </div>
        </div>

        {/* Tramos de tasa */}
        <div className="simulator-tiers" aria-label="Tasas de interés mensual por tramo">
          <div className="simulator-tier" data-active={!isLowerRateTier}>
            <span>Menor a S/ 100,000</span>
            <strong>5% mensual</strong>
          </div>
          <div className="simulator-tier" data-active={isLowerRateTier}>
            <span>Desde S/ 100,000</span>
            <strong>4% mensual</strong>
          </div>
        </div>

        {/* Selector de plazo */}
        <div className="simulator-field">
          <span id={termLabelId} className="simulator-label">
            Plazo del préstamo
          </span>
          <div className="simulator-terms" role="radiogroup" aria-labelledby={termLabelId}>
            {MORTGAGE_TERMS_MONTHS.map((term) => {
              const selected = termMonths === term;
              return (
                <button
                  key={term}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className="simulator-term-btn"
                  onClick={() => setTermMonths(term)}
                >
                  <strong>{term} meses</strong>
                  <span>Capital al mes {term}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tarjeta de propuesta de financiamiento */}
      <aside className="simulator-proposal" aria-label="Propuesta de financiamiento simulada" aria-live="polite">
        <div className="simulator-proposal-head">
          <p className="simulator-kicker">Propuesta de financiamiento</p>
          <p className="simulator-highlight-label">Cuota de interés mensual fija</p>
          <p className="simulator-highlight-value">{monthlyInterestFormatted}</p>
          <p className="simulator-highlight-meta">
            Tasa fija del {proposal.monthlyRatePercent}% mensual · Pago solo de interés
          </p>
        </div>

        <dl className="simulator-breakdown">
          <div>
            <dt>Monto del préstamo</dt>
            <dd>{amountFormatted}</dd>
          </div>
          <div>
            <dt>Tasa de interés</dt>
            <dd>{proposal.monthlyRatePercent}% mensual (fija)</dd>
          </div>
          <div>
            <dt>Plazo</dt>
            <dd>{proposal.termMonths} meses</dd>
          </div>
          <div className="simulator-breakdown-emphasis">
            <dt>Total de intereses ({proposal.termMonths} meses)</dt>
            <dd>{totalInterestFormatted}</dd>
          </div>
          <div>
            <dt>
              Comisión de colocación (4%)
              <span className="simulator-dt-note">Pago único</span>
            </dt>
            <dd>{commissionFormatted}</dd>
          </div>
          <div>
            <dt>
              Gastos notariales de hipoteca
              <span className="simulator-dt-note">Pago único · Sujeto a confirmación notarial</span>
            </dt>
            <dd>{notaryFormatted}</dd>
          </div>
          <div>
            <dt>Devolución de capital al final del plazo</dt>
            <dd>{finalCapitalFormatted}</dd>
          </div>
        </dl>

        <p className="simulator-explanation">
          El plazo es de 12 o 24 meses y la cuota mensual es fija porque se calcula aplicando la tasa fija al capital
          prestado. Durante el plazo pagas solo el interés mensual; el capital se devuelve íntegramente al final del
          plazo.
        </p>

        <div className="simulator-cta">
          <Button
            href={whatsappUrl}
            isExternal
            size="lg"
            fullWidth
            icon={<WhatsAppIcon className="size-5" />}
            iconPosition="left"
          >
            Solicitar esta propuesta por WhatsApp
          </Button>
          <Link href={mortgageTermsHref} prefetch={false} className="simulator-terms-link">
            Ver montos y condiciones completas
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <p className="simulator-disclaimer">
          Simulación referencial en soles. No constituye oferta ni aprobación de crédito; toda operación está sujeta a
          evaluación, tasación, disponibilidad de capital y formalización contractual.
        </p>
      </aside>
    </div>
  );
}
