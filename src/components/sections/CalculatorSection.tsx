import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { CalculatorReportForm } from "@/components/calculator/CalculatorReportForm";
import { RoiInputField } from "@/components/calculator/RoiInputField";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import {
  markCalculatorInteracted,
  setCalculatorAnnualCost,
} from "@/lib/calculatorEngagement";
import { openDemoCta } from "@/lib/demoCta";
import {
  ROI_DEFAULT_VALUES,
  ROI_LIMITS,
  computeRoi,
  type RoiInputKey,
  type RoiInputs,
  type RoiResults,
} from "@/lib/roiCalculator";

const ROI_FORM_SOURCE = "calculateur-rentabilite";
const CALCULATOR_TYPE = "roi";

const INPUT_FIELDS: { key: RoiInputKey; unit?: string }[] = [
  { key: "documentsPerMonth" },
  { key: "minutesPerDocument", unit: "min" },
  { key: "hourlyRate", unit: "$" },
  { key: "automatableShare", unit: "%" },
  { key: "monthlyCost", unit: "$" },
];

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const sanitizeInput = (key: RoiInputKey, rawValue: number) => {
  const { min, max } = ROI_LIMITS[key];
  return Number.isFinite(rawValue) ? clamp(rawValue, min, max) : ROI_DEFAULT_VALUES[key];
};

const toReportFields = (inputs: RoiInputs, results: RoiResults): Record<string, string> => ({
  calc_documents_per_month: String(inputs.documentsPerMonth),
  calc_minutes_per_document: String(inputs.minutesPerDocument),
  calc_hourly_rate: String(inputs.hourlyRate),
  calc_automatable_share: String(inputs.automatableShare),
  calc_monthly_cost: String(inputs.monthlyCost),
  calc_hours_freed_monthly: results.hoursFreed.toFixed(2),
  calc_annual_net_cad: results.annualNet.toFixed(2),
  calculator_type_selected: CALCULATOR_TYPE,
  tags: ROI_FORM_SOURCE,
});

const useDebounced = <T,>(value: T, delayMs: number) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
};

const ResultCard = ({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) => (
  <div
    className={
      highlight
        ? "rounded-lg border-2 border-primary bg-primary/5 p-4"
        : "rounded-lg border border-border bg-background p-4"
    }
  >
    <p className="mb-1 text-xs text-muted-foreground">{label}</p>
    <motion.p
      key={value}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`font-bold text-primary ${highlight ? "text-3xl" : "text-2xl"}`}
    >
      {value}
    </motion.p>
  </div>
);

export const CalculatorSection = () => {
  const { t, language } = useLanguage();
  const [inputs, setInputs] = useState<RoiInputs>(ROI_DEFAULT_VALUES);
  const debouncedInputs = useDebounced(inputs, 100);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const hasStartedRef = useRef(false);
  const locale = language === "fr" ? "fr-CA" : "en-CA";

  const results = useMemo(() => computeRoi(debouncedInputs), [debouncedInputs]);

  useEffect(() => {
    setCalculatorAnnualCost(results.annualNet);
  }, [results.annualNet]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat(locale, {
      currency: "CAD",
      maximumFractionDigits: 0,
      style: "currency",
    }).format(value);

  const formatHours = (value: number) =>
    `${new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)} h`;

  const trackStarted = () => {
    if (hasStartedRef.current) {
      return;
    }
    hasStartedRef.current = true;
    markCalculatorInteracted();
    trackEvent("calculator_started", {
      calc_annual_cost_cad: Math.round(results.annualNet),
      calculator_type: CALCULATOR_TYPE,
    });
  };

  const updateInput = (key: RoiInputKey, rawValue: number, fromSlider: boolean) => {
    if (fromSlider) {
      trackStarted();
    }
    setInputs((prev) => ({ ...prev, [key]: sanitizeInput(key, rawValue) }));
  };

  const handleSubmitted = () => {
    setIsSubmitted(true);
    trackEvent("calculator_completed", {
      calc_annual_cost_cad: Math.round(results.annualNet),
      calculator_type: CALCULATOR_TYPE,
    });
  };

  return (
    <section id="calculator" className="section-full scroll-mt-16 py-16 md:py-20 bg-background">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          <h2 className="section-title">{t("roi.headline")}</h2>
          <p className="section-lead">{t("roi.subtext")}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="rounded-lg border border-border bg-card p-6 md:p-8 lg:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="space-y-7 lg:col-span-3">
              {INPUT_FIELDS.map(({ key, unit }) => (
                <RoiInputField
                  key={key}
                  id={`roi-${key}`}
                  label={t(`roi.inputs.${key}`)}
                  unit={unit}
                  value={inputs[key]}
                  {...ROI_LIMITS[key]}
                  onChange={(value, fromSlider) => updateInput(key, value, fromSlider)}
                />
              ))}
            </div>

            <div className="space-y-4 lg:col-span-2" aria-live="polite">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <ResultCard label={t("roi.results.hoursFreed")} value={formatHours(results.hoursFreed)} />
                <ResultCard label={t("roi.results.monthlyValue")} value={formatCurrency(results.monthlyValue)} />
              </div>
              <ResultCard label={t("roi.results.annualNet")} value={formatCurrency(results.annualNet)} highlight />

              <dl className="space-y-1.5 rounded-lg border border-border bg-background px-4 py-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t("roi.results.annualGross")}</dt>
                  <dd className="font-semibold text-foreground">{formatCurrency(results.annualGross)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t("roi.results.manualCost")}</dt>
                  <dd className="font-semibold text-foreground">{formatCurrency(results.manualMonthlyCost)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">{t("roi.results.costAfter")}</dt>
                  <dd className="font-semibold text-primary">{formatCurrency(results.costAfterAutomation)}</dd>
                </div>
              </dl>

              <p className="text-xs text-muted-foreground leading-relaxed">{t("roi.disclaimer")}</p>

              <Button
                type="button"
                size="lg"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                onClick={() => openDemoCta({ location: "calculator", annualCostCad: results.annualNet })}
              >
                {t("cta.bookDemo")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              {!showForm && !isSubmitted && (
                <Button type="button" variant="outline" size="lg" className="w-full" onClick={() => setShowForm(true)}>
                  {t("calculator.revealCta")}
                </Button>
              )}

              {showForm && !isSubmitted && (
                <CalculatorReportForm
                  extraFields={toReportFields(inputs, results)}
                  onSubmitted={handleSubmitted}
                />
              )}

              {isSubmitted && (
                <p className="rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm font-medium text-foreground">
                  {t("roi.form.success")}
                </p>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
