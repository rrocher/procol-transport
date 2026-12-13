export type RoiInputs = {
  documentsPerMonth: number;
  minutesPerDocument: number;
  hourlyRate: number;
  automatableShare: number;
  monthlyCost: number;
};

export type RoiInputKey = keyof RoiInputs;

export const ROI_DEFAULT_VALUES: RoiInputs = {
  documentsPerMonth: 2000,
  minutesPerDocument: 5,
  hourlyRate: 35,
  automatableShare: 80,
  monthlyCost: 700,
};

export const ROI_LIMITS: Record<RoiInputKey, { min: number; max: number; step: number }> = {
  documentsPerMonth: { min: 50, max: 20000, step: 50 },
  minutesPerDocument: { min: 1, max: 30, step: 1 },
  hourlyRate: { min: 15, max: 100, step: 1 },
  automatableShare: { min: 10, max: 100, step: 5 },
  monthlyCost: { min: 0, max: 5000, step: 50 },
};

const MONTHS_PER_YEAR = 12;

export const manualHoursPerMonth = ({ documentsPerMonth, minutesPerDocument }: RoiInputs) =>
  (documentsPerMonth * minutesPerDocument) / 60;

export const hoursFreedPerMonth = (inputs: RoiInputs) =>
  manualHoursPerMonth(inputs) * (inputs.automatableShare / 100);

export const monthlyValue = (inputs: RoiInputs) => hoursFreedPerMonth(inputs) * inputs.hourlyRate;

export const annualGrossValue = (inputs: RoiInputs) => monthlyValue(inputs) * MONTHS_PER_YEAR;

export const annualNetValue = (inputs: RoiInputs) =>
  annualGrossValue(inputs) - inputs.monthlyCost * MONTHS_PER_YEAR;

export const manualMonthlyCost = (inputs: RoiInputs) =>
  manualHoursPerMonth(inputs) * inputs.hourlyRate;

export const monthlyCostAfterAutomation = (inputs: RoiInputs) =>
  manualMonthlyCost(inputs) - monthlyValue(inputs) + inputs.monthlyCost;

export const computeRoi = (inputs: RoiInputs) => ({
  hoursFreed: hoursFreedPerMonth(inputs),
  monthlyValue: monthlyValue(inputs),
  annualGross: annualGrossValue(inputs),
  annualNet: annualNetValue(inputs),
  manualMonthlyCost: manualMonthlyCost(inputs),
  costAfterAutomation: monthlyCostAfterAutomation(inputs),
});

export type RoiResults = ReturnType<typeof computeRoi>;
