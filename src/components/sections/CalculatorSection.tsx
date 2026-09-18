import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { useLanguage } from "@/contexts/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import {
  markCalculatorInteracted,
  setCalculatorAnnualCost,
} from "@/lib/calculatorEngagement";
import { openDemoCta } from "@/lib/demoCta";
import {
  LEADMAGNET_COMPANY_FIELD,
  LEADMAGNET_EMAIL_FIELD,
  LEADMAGNET_FIRST_NAME_FIELD,
  LEADMAGNET_FORM_ACTION,
  getMailchimpHoneypotName,
} from "@/lib/constants";

type CalculatorMode = "manual" | "treasury";

const MANUAL_DEFAULT_VALUES = {
  deliveriesPerDriver: 15,
  drivers: 10,
  hourlyRate: 22,
  minutesPerDelivery: 8,
};

const MANUAL_LIMITS = {
  deliveriesPerDriver: { max: 100, min: 1, step: 1 },
  drivers: { max: 500, min: 1, step: 1 },
  hourlyRate: { max: 60, min: 15, step: 0.5 },
  minutesPerDelivery: { max: 30, min: 1, step: 1 },
};

const TREASURY_DEFAULT_VALUES = {
  financingRate: 9,
  monthlyRevenue: 350000,
  problematicDeliveriesRate: 18,
  processingDelayDays: 5,
};

const TREASURY_LIMITS = {
  financingRate: { max: 25, min: 1, step: 0.5 },
  monthlyRevenue: { max: 5000000, min: 30000, step: 10000 },
  problematicDeliveriesRate: { max: 80, min: 1, step: 1 },
  processingDelayDays: { max: 30, min: 1, step: 1 },
};

const MANUAL_FORM_SOURCE = "calculateur-traitement-manuel";
const TREASURY_FORM_SOURCE = "calculateur-tresorerie";

const reportFormSchema = z.object({
  company: z.string().optional(),
  email: z.string().min(1, "Required").email("Invalid email"),
  firstName: z.string().min(1, "Required"),
});

type ReportFormValues = z.infer<typeof reportFormSchema>;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

export const CalculatorSection = () => {
  const { t, language } = useLanguage();
  const [activeCalculator, setActiveCalculator] = useState<CalculatorMode>("treasury");
  const [manualInputs, setManualInputs] = useState(MANUAL_DEFAULT_VALUES);
  const [debouncedManualInputs, setDebouncedManualInputs] =
    useState(MANUAL_DEFAULT_VALUES);
  const [treasuryInputs, setTreasuryInputs] = useState(TREASURY_DEFAULT_VALUES);
  const [debouncedTreasuryInputs, setDebouncedTreasuryInputs] = useState(
    TREASURY_DEFAULT_VALUES
  );
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const startedModesRef = useRef<Set<CalculatorMode>>(new Set());
  const formRevealTimeoutRef = useRef<number>();
  const locale = language === "fr" ? "fr-CA" : "en-CA";

  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportFormSchema),
    defaultValues: {
      company: "",
      email: "",
      firstName: "",
    },
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedManualInputs(manualInputs);
    }, 100);

    return () => window.clearTimeout(timer);
  }, [manualInputs]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedTreasuryInputs(treasuryInputs);
    }, 100);

    return () => window.clearTimeout(timer);
  }, [treasuryInputs]);

  useEffect(() => {
    if (!hasInteracted || showForm) {
      return;
    }

    formRevealTimeoutRef.current = window.setTimeout(() => {
      setShowForm(true);
    }, 5000);

    return () => {
      if (formRevealTimeoutRef.current) {
        window.clearTimeout(formRevealTimeoutRef.current);
      }
    };
  }, [hasInteracted, showForm]);

  const manualMetrics = useMemo(() => {
    const hoursPerDay =
      (debouncedManualInputs.drivers *
        debouncedManualInputs.deliveriesPerDriver *
        debouncedManualInputs.minutesPerDelivery) /
      60;

    return {
      annualCost: hoursPerDay * debouncedManualInputs.hourlyRate * 250,
      fteEquivalent: (hoursPerDay * 250) / 1820,
      hoursPerWeek: hoursPerDay * 5,
    };
  }, [debouncedManualInputs]);

  const treasuryMetrics = useMemo(() => {
    const affectedRevenuePerMonth =
      debouncedTreasuryInputs.monthlyRevenue *
      (debouncedTreasuryInputs.problematicDeliveriesRate / 100);

    const immobilizedCashMonthly =
      affectedRevenuePerMonth * (debouncedTreasuryInputs.processingDelayDays / 30);

    return {
      annualFinancingCost:
        immobilizedCashMonthly * (debouncedTreasuryInputs.financingRate / 100) * 12,
      immobilizedCashMonthly,
      lostBillingDaysAnnual:
        debouncedTreasuryInputs.processingDelayDays *
        12 *
        (debouncedTreasuryInputs.problematicDeliveriesRate / 100),
    };
  }, [debouncedTreasuryInputs]);

  const selectedAnnualValueCad =
    activeCalculator === "manual"
      ? manualMetrics.annualCost
      : treasuryMetrics.annualFinancingCost;

  useEffect(() => {
    setCalculatorAnnualCost(selectedAnnualValueCad);
  }, [selectedAnnualValueCad]);

  const manualIsActive = useMemo(
    () =>
      manualInputs.drivers !== MANUAL_DEFAULT_VALUES.drivers ||
      manualInputs.deliveriesPerDriver !== MANUAL_DEFAULT_VALUES.deliveriesPerDriver ||
      manualInputs.minutesPerDelivery !== MANUAL_DEFAULT_VALUES.minutesPerDelivery ||
      manualInputs.hourlyRate !== MANUAL_DEFAULT_VALUES.hourlyRate,
    [manualInputs]
  );

  const manualContextMessage = useMemo(() => {
    if (manualMetrics.annualCost < 10000) {
      return t("calculator.context.low");
    }

    if (manualMetrics.annualCost <= 50000) {
      return t("calculator.context.mid");
    }

    return t("calculator.context.high");
  }, [manualMetrics.annualCost, t]);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat(locale, {
      currency: "CAD",
      maximumFractionDigits: 0,
      style: "currency",
    }).format(value);

  const formatDecimal = (value: number) =>
    new Intl.NumberFormat(locale, {
      maximumFractionDigits: 1,
      minimumFractionDigits: 1,
    }).format(value);

  const trackStarted = (mode: CalculatorMode, annualValueCad: number) => {
    if (startedModesRef.current.has(mode)) {
      return;
    }

    startedModesRef.current.add(mode);
    setHasInteracted(true);
    markCalculatorInteracted();
    trackEvent("calculator_started", {
      calc_annual_cost_cad: Math.round(annualValueCad),
      calculator_type: mode,
    });
  };

  const updateManualInput = (
    key: keyof typeof MANUAL_DEFAULT_VALUES,
    rawValue: number,
    fromSlider = false
  ) => {
    const limits = MANUAL_LIMITS[key];
    const safeValue = Number.isFinite(rawValue)
      ? clamp(rawValue, limits.min, limits.max)
      : MANUAL_DEFAULT_VALUES[key];

    if (fromSlider) {
      trackStarted("manual", manualMetrics.annualCost);
    }

    setManualInputs((prev) => ({
      ...prev,
      [key]: safeValue,
    }));
  };

  const updateTreasuryInput = (
    key: keyof typeof TREASURY_DEFAULT_VALUES,
    rawValue: number,
    fromSlider = false
  ) => {
    const limits = TREASURY_LIMITS[key];
    const safeValue = Number.isFinite(rawValue)
      ? clamp(rawValue, limits.min, limits.max)
      : TREASURY_DEFAULT_VALUES[key];

    if (fromSlider) {
      trackStarted("treasury", treasuryMetrics.annualFinancingCost);
    }

    setTreasuryInputs((prev) => ({
      ...prev,
      [key]: safeValue,
    }));
  };

  const submitReport = async (values: ReportFormValues) => {
    const action = LEADMAGNET_FORM_ACTION.replace(/&amp;/g, "&");
    const isMailchimp = action.includes("list-manage.com");
    const honeypotName = getMailchimpHoneypotName(action);

    if (action) {
      const payload = new FormData();
      payload.append(LEADMAGNET_EMAIL_FIELD, values.email);
      payload.append(LEADMAGNET_FIRST_NAME_FIELD, values.firstName);
      payload.append(LEADMAGNET_COMPANY_FIELD, values.company || "");

      payload.append("calc_drivers", String(manualInputs.drivers));
      payload.append(
        "calc_deliveries_per_day",
        String(manualInputs.deliveriesPerDriver)
      );
      payload.append(
        "calc_minutes_per_delivery",
        String(manualInputs.minutesPerDelivery)
      );
      payload.append("calc_hourly_rate", String(manualInputs.hourlyRate));
      payload.append("calc_annual_cost_cad", manualMetrics.annualCost.toFixed(2));
      payload.append("calc_hours_per_week", manualMetrics.hoursPerWeek.toFixed(2));

      payload.append(
        "calc_treasury_immobilized_monthly_cad",
        treasuryMetrics.immobilizedCashMonthly.toFixed(2)
      );
      payload.append(
        "calc_treasury_financing_cost_annual_cad",
        treasuryMetrics.annualFinancingCost.toFixed(2)
      );
      payload.append(
        "calc_treasury_billing_days_lost_annual",
        treasuryMetrics.lostBillingDaysAnnual.toFixed(2)
      );

      payload.append("calculator_type_selected", activeCalculator);
      payload.append(
        "tags",
        activeCalculator === "manual" ? MANUAL_FORM_SOURCE : TREASURY_FORM_SOURCE
      );

      if (isMailchimp) {
        payload.append("subscribe", "Subscribe");
      }

      if (honeypotName) {
        payload.append(honeypotName, "");
      }

      try {
        await fetch(action, {
          body: payload,
          method: "POST",
          mode: "no-cors",
        });
      } catch {
        // Keep UX moving even when provider response cannot be read.
      }
    }

    setIsSubmitted(true);
    setShowForm(true);
    trackEvent("calculator_completed", {
      calc_annual_cost_cad: Math.round(selectedAnnualValueCad),
      calculator_type: activeCalculator,
    });
  };

  const handleManualSliderKeyboard =
    (key: keyof typeof MANUAL_DEFAULT_VALUES) =>
    (event: KeyboardEvent<HTMLSpanElement>) => {
      if (!event.shiftKey) {
        return;
      }

      const isIncrease = event.key === "ArrowRight" || event.key === "ArrowUp";
      const isDecrease = event.key === "ArrowLeft" || event.key === "ArrowDown";
      if (!isIncrease && !isDecrease) {
        return;
      }

      event.preventDefault();
      const direction = isIncrease ? 1 : -1;
      updateManualInput(key, manualInputs[key] + direction * 10, true);
    };

  const handleTreasurySliderKeyboard =
    (key: keyof typeof TREASURY_DEFAULT_VALUES) =>
    (event: KeyboardEvent<HTMLSpanElement>) => {
      if (!event.shiftKey) {
        return;
      }

      const isIncrease = event.key === "ArrowRight" || event.key === "ArrowUp";
      const isDecrease = event.key === "ArrowLeft" || event.key === "ArrowDown";
      if (!isIncrease && !isDecrease) {
        return;
      }

      event.preventDefault();
      const direction = isIncrease ? 1 : -1;
      updateTreasuryInput(key, treasuryInputs[key] + direction * 10, true);
    };

  return (
    <section id="calculator" className="section-full py-16 md:py-20 bg-background">
      <div className="section-full-inner">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            {t("calculator.headline")}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mt-4">
            {t("calculator.subtext")}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <div className="mb-6 flex justify-center">
            <div className="inline-flex rounded-lg border border-border bg-background p-1">
              <Button
                type="button"
                size="sm"
                variant={activeCalculator === "treasury" ? "default" : "ghost"}
                onClick={() => setActiveCalculator("treasury")}
              >
                {t("calculator.mode.treasury")}
              </Button>
              <Button
                type="button"
                size="sm"
                variant={activeCalculator === "manual" ? "default" : "ghost"}
                onClick={() => setActiveCalculator("manual")}
              >
                {t("calculator.mode.manual")}
              </Button>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 md:p-8 lg:p-10">
            <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
              {activeCalculator === "treasury"
                ? t("calculator.treasury.title")
                : t("calculator.manual.title")}
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              {activeCalculator === "treasury"
                ? t("calculator.treasury.description")
                : t("calculator.manual.description")}
            </p>

            <div className="grid gap-8 lg:grid-cols-5">
              <div className="space-y-8 lg:col-span-3">
                {activeCalculator === "treasury" && (
                  <>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <label htmlFor="monthly-revenue-input" className="text-sm font-medium text-foreground">
                          {t("calculator.treasury.inputs.monthlyRevenue")}
                        </label>
                        <Input
                          id="monthly-revenue-input"
                          type="number"
                          min={TREASURY_LIMITS.monthlyRevenue.min}
                          max={TREASURY_LIMITS.monthlyRevenue.max}
                          step={TREASURY_LIMITS.monthlyRevenue.step}
                          value={treasuryInputs.monthlyRevenue}
                          className="w-32 text-right"
                          aria-label={t("calculator.treasury.inputs.monthlyRevenue")}
                          onChange={(event) =>
                            updateTreasuryInput("monthlyRevenue", Number(event.target.value))
                          }
                        />
                      </div>
                      <Slider
                        value={[treasuryInputs.monthlyRevenue]}
                        min={TREASURY_LIMITS.monthlyRevenue.min}
                        max={TREASURY_LIMITS.monthlyRevenue.max}
                        step={TREASURY_LIMITS.monthlyRevenue.step}
                        aria-label={t("calculator.treasury.inputs.monthlyRevenue")}
                        onKeyDown={handleTreasurySliderKeyboard("monthlyRevenue")}
                        onValueChange={(value) =>
                          updateTreasuryInput("monthlyRevenue", value[0], true)
                        }
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <label htmlFor="processing-delay-input" className="text-sm font-medium text-foreground">
                          {t("calculator.treasury.inputs.processingDelayDays")}
                        </label>
                        <Input
                          id="processing-delay-input"
                          type="number"
                          min={TREASURY_LIMITS.processingDelayDays.min}
                          max={TREASURY_LIMITS.processingDelayDays.max}
                          step={TREASURY_LIMITS.processingDelayDays.step}
                          value={treasuryInputs.processingDelayDays}
                          className="w-24 text-right"
                          aria-label={t("calculator.treasury.inputs.processingDelayDays")}
                          onChange={(event) =>
                            updateTreasuryInput("processingDelayDays", Number(event.target.value))
                          }
                        />
                      </div>
                      <Slider
                        value={[treasuryInputs.processingDelayDays]}
                        min={TREASURY_LIMITS.processingDelayDays.min}
                        max={TREASURY_LIMITS.processingDelayDays.max}
                        step={TREASURY_LIMITS.processingDelayDays.step}
                        aria-label={t("calculator.treasury.inputs.processingDelayDays")}
                        onKeyDown={handleTreasurySliderKeyboard("processingDelayDays")}
                        onValueChange={(value) =>
                          updateTreasuryInput("processingDelayDays", value[0], true)
                        }
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <label htmlFor="problematic-rate-input" className="text-sm font-medium text-foreground">
                          {t("calculator.treasury.inputs.problematicRate")}
                        </label>
                        <Input
                          id="problematic-rate-input"
                          type="number"
                          min={TREASURY_LIMITS.problematicDeliveriesRate.min}
                          max={TREASURY_LIMITS.problematicDeliveriesRate.max}
                          step={TREASURY_LIMITS.problematicDeliveriesRate.step}
                          value={treasuryInputs.problematicDeliveriesRate}
                          className="w-24 text-right"
                          aria-label={t("calculator.treasury.inputs.problematicRate")}
                          onChange={(event) =>
                            updateTreasuryInput(
                              "problematicDeliveriesRate",
                              Number(event.target.value)
                            )
                          }
                        />
                      </div>
                      <Slider
                        value={[treasuryInputs.problematicDeliveriesRate]}
                        min={TREASURY_LIMITS.problematicDeliveriesRate.min}
                        max={TREASURY_LIMITS.problematicDeliveriesRate.max}
                        step={TREASURY_LIMITS.problematicDeliveriesRate.step}
                        aria-label={t("calculator.treasury.inputs.problematicRate")}
                        onKeyDown={handleTreasurySliderKeyboard("problematicDeliveriesRate")}
                        onValueChange={(value) =>
                          updateTreasuryInput("problematicDeliveriesRate", value[0], true)
                        }
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <label htmlFor="financing-rate-input" className="text-sm font-medium text-foreground">
                          {t("calculator.treasury.inputs.financingRate")}
                        </label>
                        <Input
                          id="financing-rate-input"
                          type="number"
                          min={TREASURY_LIMITS.financingRate.min}
                          max={TREASURY_LIMITS.financingRate.max}
                          step={TREASURY_LIMITS.financingRate.step}
                          value={treasuryInputs.financingRate}
                          className="w-24 text-right"
                          aria-label={t("calculator.treasury.inputs.financingRate")}
                          onChange={(event) =>
                            updateTreasuryInput("financingRate", Number(event.target.value))
                          }
                        />
                      </div>
                      <Slider
                        value={[treasuryInputs.financingRate]}
                        min={TREASURY_LIMITS.financingRate.min}
                        max={TREASURY_LIMITS.financingRate.max}
                        step={TREASURY_LIMITS.financingRate.step}
                        aria-label={t("calculator.treasury.inputs.financingRate")}
                        onKeyDown={handleTreasurySliderKeyboard("financingRate")}
                        onValueChange={(value) =>
                          updateTreasuryInput("financingRate", value[0], true)
                        }
                      />
                    </div>
                  </>
                )}

                {activeCalculator === "manual" && (
                  <>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <label htmlFor="drivers-input" className="text-sm font-medium text-foreground">
                          {t("calculator.inputs.drivers")}
                        </label>
                        <Input
                          id="drivers-input"
                          type="number"
                          min={MANUAL_LIMITS.drivers.min}
                          max={MANUAL_LIMITS.drivers.max}
                          step={MANUAL_LIMITS.drivers.step}
                          value={manualInputs.drivers}
                          className="w-24 text-right"
                          aria-label={t("calculator.inputs.drivers")}
                          onChange={(event) =>
                            updateManualInput("drivers", Number(event.target.value))
                          }
                        />
                      </div>
                      <Slider
                        value={[manualInputs.drivers]}
                        min={MANUAL_LIMITS.drivers.min}
                        max={MANUAL_LIMITS.drivers.max}
                        step={MANUAL_LIMITS.drivers.step}
                        aria-label={t("calculator.inputs.drivers")}
                        onKeyDown={handleManualSliderKeyboard("drivers")}
                        onValueChange={(value) =>
                          updateManualInput("drivers", value[0], true)
                        }
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <label htmlFor="deliveries-input" className="text-sm font-medium text-foreground">
                          {t("calculator.inputs.deliveries")}
                        </label>
                        <Input
                          id="deliveries-input"
                          type="number"
                          min={MANUAL_LIMITS.deliveriesPerDriver.min}
                          max={MANUAL_LIMITS.deliveriesPerDriver.max}
                          step={MANUAL_LIMITS.deliveriesPerDriver.step}
                          value={manualInputs.deliveriesPerDriver}
                          className="w-24 text-right"
                          aria-label={t("calculator.inputs.deliveries")}
                          onChange={(event) =>
                            updateManualInput(
                              "deliveriesPerDriver",
                              Number(event.target.value)
                            )
                          }
                        />
                      </div>
                      <Slider
                        value={[manualInputs.deliveriesPerDriver]}
                        min={MANUAL_LIMITS.deliveriesPerDriver.min}
                        max={MANUAL_LIMITS.deliveriesPerDriver.max}
                        step={MANUAL_LIMITS.deliveriesPerDriver.step}
                        aria-label={t("calculator.inputs.deliveries")}
                        onKeyDown={handleManualSliderKeyboard("deliveriesPerDriver")}
                        onValueChange={(value) =>
                          updateManualInput("deliveriesPerDriver", value[0], true)
                        }
                      />
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-4">
                        <label htmlFor="minutes-input" className="text-sm font-medium text-foreground">
                          {t("calculator.inputs.minutes")}
                        </label>
                        <Input
                          id="minutes-input"
                          type="number"
                          min={MANUAL_LIMITS.minutesPerDelivery.min}
                          max={MANUAL_LIMITS.minutesPerDelivery.max}
                          step={MANUAL_LIMITS.minutesPerDelivery.step}
                          value={manualInputs.minutesPerDelivery}
                          className="w-24 text-right"
                          aria-label={t("calculator.inputs.minutes")}
                          onChange={(event) =>
                            updateManualInput(
                              "minutesPerDelivery",
                              Number(event.target.value)
                            )
                          }
                        />
                      </div>
                      <Slider
                        value={[manualInputs.minutesPerDelivery]}
                        min={MANUAL_LIMITS.minutesPerDelivery.min}
                        max={MANUAL_LIMITS.minutesPerDelivery.max}
                        step={MANUAL_LIMITS.minutesPerDelivery.step}
                        aria-label={t("calculator.inputs.minutes")}
                        onKeyDown={handleManualSliderKeyboard("minutesPerDelivery")}
                        onValueChange={(value) =>
                          updateManualInput("minutesPerDelivery", value[0], true)
                        }
                      />
                    </div>

                    <div className="space-y-3">
                      <label htmlFor="hourly-rate-input" className="text-sm font-medium text-foreground">
                        {t("calculator.inputs.hourlyRate")}
                      </label>
                      <Input
                        id="hourly-rate-input"
                        type="number"
                        min={MANUAL_LIMITS.hourlyRate.min}
                        max={MANUAL_LIMITS.hourlyRate.max}
                        step={MANUAL_LIMITS.hourlyRate.step}
                        value={manualInputs.hourlyRate}
                        aria-label={t("calculator.inputs.hourlyRate")}
                        onChange={(event) =>
                          updateManualInput("hourlyRate", Number(event.target.value))
                        }
                      />
                    </div>
                  </>
                )}
              </div>

              <div className="space-y-4 lg:col-span-2" aria-live="polite">
                {activeCalculator === "treasury" && (
                  <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                    <div className="rounded-lg border border-border bg-background p-4">
                      <p className="text-xs text-muted-foreground mb-2">
                        {t("calculator.treasury.results.immobilizedCash")}
                      </p>
                      <motion.p
                        key={treasuryMetrics.immobilizedCashMonthly}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-2xl font-bold text-primary"
                      >
                        {formatCurrency(treasuryMetrics.immobilizedCashMonthly)}{" "}
                        <span className="text-sm font-medium text-muted-foreground">
                          {t("calculator.treasury.results.immobilizedCashValue")}
                        </span>
                      </motion.p>
                    </div>

                    <div className="rounded-lg border border-border bg-background p-4">
                      <p className="text-xs text-muted-foreground mb-2">
                        {t("calculator.treasury.results.financingCost")}
                      </p>
                      <motion.p
                        key={treasuryMetrics.annualFinancingCost}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-2xl font-bold text-primary"
                      >
                        {formatCurrency(treasuryMetrics.annualFinancingCost)}{" "}
                        <span className="text-sm font-medium text-muted-foreground">
                          {t("calculator.treasury.results.financingCostValue")}
                        </span>
                      </motion.p>
                    </div>

                    <div className="rounded-lg border border-border bg-background p-4">
                      <p className="text-xs text-muted-foreground mb-2">
                        {t("calculator.treasury.results.billingDaysLost")}
                      </p>
                      <motion.p
                        key={treasuryMetrics.lostBillingDaysAnnual}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-2xl font-bold text-primary"
                      >
                        {formatDecimal(treasuryMetrics.lostBillingDaysAnnual)}{" "}
                        <span className="text-sm font-medium text-muted-foreground">
                          {t("calculator.treasury.results.billingDaysLostValue")}
                        </span>
                      </motion.p>
                    </div>
                  </div>
                )}

                {activeCalculator === "manual" && (
                  <>
                    <div
                      className={[
                        "grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3",
                        !manualIsActive ? "opacity-70" : "",
                      ].join(" ")}
                    >
                      <div className="rounded-lg border border-border bg-background p-4">
                        <p className="text-xs text-muted-foreground mb-2">
                          {t("calculator.results.hoursPerWeek")}
                        </p>
                        <motion.p
                          key={manualMetrics.hoursPerWeek}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-2xl font-bold text-primary"
                        >
                          {formatDecimal(manualMetrics.hoursPerWeek)}{" "}
                          <span className="text-sm font-medium text-muted-foreground">
                            {t("calculator.results.hoursPerWeekValue")}
                          </span>
                        </motion.p>
                      </div>

                      <div className="rounded-lg border border-border bg-background p-4">
                        <p className="text-xs text-muted-foreground mb-2">
                          {t("calculator.results.annualCost")}
                        </p>
                        <motion.p
                          key={manualMetrics.annualCost}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-2xl font-bold text-primary"
                        >
                          {formatCurrency(manualMetrics.annualCost)}{" "}
                          <span className="text-sm font-medium text-muted-foreground">
                            {t("calculator.results.annualCostValue")}
                          </span>
                        </motion.p>
                      </div>

                      <div className="rounded-lg border border-border bg-background p-4">
                        <p className="text-xs text-muted-foreground mb-2">
                          {t("calculator.results.fte")}
                        </p>
                        <motion.p
                          key={manualMetrics.fteEquivalent}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-2xl font-bold text-primary"
                        >
                          {formatDecimal(manualMetrics.fteEquivalent)}{" "}
                          <span className="text-sm font-medium text-muted-foreground">
                            {t("calculator.results.fteValue")}
                          </span>
                        </motion.p>
                      </div>
                    </div>

                    <p
                      className={[
                        "rounded-lg border border-border bg-background px-4 py-3 text-sm",
                        manualIsActive ? "text-foreground" : "text-muted-foreground",
                      ].join(" ")}
                    >
                      {manualIsActive ? manualContextMessage : t("calculator.stateHint")}
                    </p>
                  </>
                )}

                {!showForm && !isSubmitted && (
                  <Button
                    type="button"
                    size="lg"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                    onClick={() => setShowForm(true)}
                  >
                    {t("calculator.revealCta")}
                  </Button>
                )}

                {showForm && !isSubmitted && (
                  <Form {...form}>
                    <form
                      className="space-y-3 rounded-lg border border-border bg-background p-4"
                      onSubmit={(event) => {
                        event.preventDefault();
                        form.handleSubmit(submitReport)();
                      }}
                    >
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                type="text"
                                autoComplete="given-name"
                                placeholder={t("calculator.form.firstName")}
                                aria-label={t("calculator.form.firstName")}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                type="email"
                                autoComplete="email"
                                placeholder={t("calculator.form.email")}
                                aria-label={t("calculator.form.email")}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="company"
                        render={({ field }) => (
                          <FormItem>
                            <FormControl>
                              <Input
                                type="text"
                                autoComplete="organization"
                                placeholder={t("calculator.form.company")}
                                aria-label={t("calculator.form.company")}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                        disabled={form.formState.isSubmitting}
                      >
                        {t("calculator.form.submit")}
                      </Button>
                      <p className="text-xs text-muted-foreground">
                        {t("calculator.form.trust")}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {t("calculator.form.privacy")}
                      </p>
                    </form>
                  </Form>
                )}

                {isSubmitted && (
                  <div className="space-y-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
                    <p className="text-sm font-medium text-foreground">
                      {t("calculator.form.success")}
                    </p>
                    <Button
                      type="button"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
                      onClick={() =>
                        openDemoCta({
                          location: "calculator",
                          annualCostCad: selectedAnnualValueCad,
                        })
                      }
                    >
                      {t("calculator.form.demoCta")}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
