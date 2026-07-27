export const CALCULATOR_INTERACTED_EVENT = "procol:calculator-interacted";

const CALCULATOR_INTERACTED_STORAGE_KEY = "procol:calculator-interacted";
const CALCULATOR_ANNUAL_COST_STORAGE_KEY = "procol:calculator-annual-cost-cad";

export const hasCalculatorInteracted = () => {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return sessionStorage.getItem(CALCULATOR_INTERACTED_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
};

export const markCalculatorInteracted = () => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    sessionStorage.setItem(CALCULATOR_INTERACTED_STORAGE_KEY, "true");
  } catch {
    // ignore storage write errors
  }

  window.dispatchEvent(new Event(CALCULATOR_INTERACTED_EVENT));
};

export const setCalculatorAnnualCost = (value: number) => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    sessionStorage.setItem(
      CALCULATOR_ANNUAL_COST_STORAGE_KEY,
      String(Math.round(value))
    );
  } catch {
    // ignore storage write errors
  }
};

export const getCalculatorAnnualCost = () => {
  if (typeof window === "undefined") {
    return undefined;
  }

  try {
    const value = Number(sessionStorage.getItem(CALCULATOR_ANNUAL_COST_STORAGE_KEY));
    if (Number.isFinite(value)) {
      return value;
    }
  } catch {
    // ignore storage read errors
  }

  return undefined;
};
