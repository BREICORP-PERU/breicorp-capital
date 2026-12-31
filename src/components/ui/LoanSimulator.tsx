"use client";

import { useId, useMemo, useState, type ChangeEvent } from "react";
import Link from "next/link";
import { AlertCircle, ArrowDown, ArrowUpRight, Info } from "lucide-react";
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

const PRESET_AMOUNTS = [
  { value: 50_000, shortLabel: "50k" },
  { value: 100_000, shortLabel: "100k" },
  { value: 150_000, shortLabel: "150k" },
  { value: 300_000, shortLabel: "300k" },
  { value: 500_000, shortLabel: "500k" },
] as const;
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
          placementCommissionPercent: proposal.placementCommissionPercent,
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
      proposal.placementCommissionPercent,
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
    if (!Number.isFinite(amount) || amount <= 0 || amount < MORTGAGE_MIN_AMOUNT) {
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
    <div className="simulator-shell">
      <div className="simulator-grid">
        {/* Panel de controles */}
        <div className="simulator-controls">
          <div className="simulator-field">
            <label htmlFor={amountId} className="simulator-label">
              Monto del préstamo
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
                <span>S/ 1,000,000</span>
              </div>
            </div>

            <div className="simulator-presets" role="group" aria-label="Montos de referencia">
              {PRESET_AMOUNTS.map(({ value, shortLabel }) => {
                const active = proposal.amount === value && !isBelowMin;
                return (
                  <button
                    key={value}
                    type="button"
                    className="simulator-preset-btn"
                    aria-pressed={active}
                    onClick={() => selectPreset(value)}
                  >
                    S/ {shortLabel}
                  </button>
                );
              })}
            </div>

            {(isBelowMin || proposal.exceedsStandardMax) ? (
              <div id={helpId}>
                {isBelowMin ? (
                  <p className="simulator-notice simulator-notice-warn" role="alert">
                    <AlertCircle size={15} aria-hidden="true" />
                    <span>
                      Mínimo <strong>S/ 20,000.00</strong>. Mostrando cálculo base.
                    </span>
                  </p>
                ) : (
                  <p className="simulator-notice simulator-notice-info" role="status">
                    <Info size={15} aria-hidden="true" />
                    <span>
                      Montos mayores a <strong>S/ 1,000,000</strong> sujetos a evaluación individual.
                    </span>
                  </p>
                )}
              </div>
            ) : (
              <p id={helpId} className="simulator-help">
                Desde S/ 100,000 la tasa baja de 5% a 4% mensual.
              </p>
            )}
          </div>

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

          <div className="simulator-field">
            <span id={termLabelId} className="simulator-label">
              Plazo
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
                    <span>Capital al vencimiento</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Vista instantánea compacta solo en móvil para ver el resultado sin scrollear */}
          <a href="#propuesta-simulador" className="simulator-mobile-preview">
            <div>
              <span>Cuota fija · {proposal.monthlyRatePercent}% · {proposal.termMonths} m</span>
              <strong>{monthlyInterestFormatted} / mes</strong>
            </div>
            <span className="simulator-mobile-jump">
              Ver detalle
              <ArrowDown size={15} aria-hidden="true" />
            </span>
          </a>
        </div>

        {/* Tarjeta de propuesta de financiamiento */}
        <aside
          id="propuesta-simulador"
          className="simulator-proposal"
          aria-label="Propuesta de financiamiento simulada"
          aria-live="polite"
        >
          <div className="simulator-proposal-head">
            <p className="simulator-kicker">Propuesta de financiamiento</p>
            <p className="simulator-highlight-label">Cuota de interés mensual fija</p>
            <p className="simulator-highlight-value">{monthlyInterestFormatted}</p>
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
                Comisión de colocación ({proposal.placementCommissionPercent}%)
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
          </div>
        </aside>
      </div>

      {/* Pie unificado de ancho completo: evita huecos sin repetir datos */}
      <footer className="simulator-footnote">
        <p className="simulator-explanation">
          El plazo es de 12 o 24 meses y la cuota mensual es fija porque se calcula aplicando la tasa fija al capital
          prestado. Durante el plazo pagas solo el interés mensual; el capital se devuelve íntegramente al final del
          plazo.
        </p>
        <div className="simulator-footnote-meta">
          <Link href={mortgageTermsHref} prefetch={false} className="simulator-terms-link">
            Ver montos y condiciones completas
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <p className="simulator-disclaimer">
            Simulación referencial en soles. Sujeta a evaluación, tasación y formalización contractual.
          </p>
        </div>
      </footer>
    </div>
  );
}
