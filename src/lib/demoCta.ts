import { getCalculatorAnnualCost } from "@/lib/calculatorEngagement";
import { trackEvent } from "@/lib/analytics";
import { CALENDLY_URL } from "@/lib/constants";

interface OpenDemoOptions {
  location: "header" | "hero" | "solutions" | "calculator" | "offer" | "footer" | "segment" | "sticky";
  annualCostCad?: number;
}

export const openDemoCta = ({ location, annualCostCad }: OpenDemoOptions) => {
  const fallbackAnnualCost = getCalculatorAnnualCost();
  const effectiveAnnualCost =
    typeof annualCostCad === "number" ? annualCostCad : fallbackAnnualCost;

  trackEvent("demo_cta_clicked", {
    cta_location: location,
    ...(typeof effectiveAnnualCost === "number"
      ? { calc_annual_cost_cad: Math.round(effectiveAnnualCost) }
      : {}),
  });

  window.open(CALENDLY_URL, "_blank", "noopener,noreferrer");
};
