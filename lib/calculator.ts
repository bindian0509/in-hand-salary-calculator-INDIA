export type TaxRegime = "old" | "new";
export type CityType = "metro" | "non-metro";
export type AgeBand = "<60" | "60-79" | "80+";

export interface SalaryInput {
  annualBase: number;
  cityType: CityType;
  ageBand: AgeBand;
  otherDeductions?: number;
}

export interface MonthlyBreakdown {
  gross: number;
  pfEmployee: number;
  professionalTax: number;
  incomeTax: number;
  takeHome: number;
}

export interface RegimeResult {
  regime: TaxRegime;
  taxableIncome: number;
  baseTax: number;
  surcharge: number;
  cess: number;
  totalTax: number;
  monthlyTax: number;
  annualTakeHome: number;
  monthlyTakeHome: number;
  effectiveTaxRate: number;
}

export interface CalculationResult {
  input: SalaryInput;
  breakdown: {
    annualGross: number;
    monthlyGross: number;
    annualBasic: number;
    annualHra: number;
    annualSpecialAllowance: number;
    pfEmployeeAnnual: number;
    pfEmployerAnnual: number;
    professionalTaxAnnual: number;
    standardDeduction: number;
    otherDeductions: number;
    deductionsTotal: number;
  };
  oldRegime: RegimeResult;
  newRegime: RegimeResult;
  recommended: TaxRegime;
}

export const STANDARD_DEDUCTION = 50_000;
export const PF_RATE = 0.12;
export const PF_WAGE_CAP = 15_000; // monthly wage ceiling for PF calculation
export const PROFESSIONAL_TAX_METRO = 200;
export const PROFESSIONAL_TAX_NON_METRO = 150;

const NEW_REGIME_SLABS = [
  { upto: 300_000, rate: 0 },
  { upto: 600_000, rate: 0.05 },
  { upto: 900_000, rate: 0.1 },
  { upto: 1_200_000, rate: 0.15 },
  { upto: 1_500_000, rate: 0.2 },
  { upto: Infinity, rate: 0.3 },
];

const OLD_REGIME_SLABS: Record<AgeBand, { upto: number; rate: number }[]> = {
  "<60": [
    { upto: 250_000, rate: 0 },
    { upto: 500_000, rate: 0.05 },
    { upto: 1_000_000, rate: 0.2 },
    { upto: Infinity, rate: 0.3 },
  ],
  "60-79": [
    { upto: 300_000, rate: 0 },
    { upto: 500_000, rate: 0.05 },
    { upto: 1_000_000, rate: 0.2 },
    { upto: Infinity, rate: 0.3 },
  ],
  "80+": [
    { upto: 500_000, rate: 0 },
    { upto: 1_000_000, rate: 0.2 },
    { upto: Infinity, rate: 0.3 },
  ],
};

const getSurchargeRate = (income: number, regime: TaxRegime) => {
  if (income > 50_000_000) return regime === "new" ? 0.25 : 0.37;
  if (income > 20_000_000) return 0.25;
  if (income > 10_000_000) return 0.15;
  if (income > 5_000_000) return 0.1;
  return 0;
};

const calculateSlabTax = (
  income: number,
  slabs: { upto: number; rate: number }[],
): number => {
  let remaining = income;
  let lowerBound = 0;
  let tax = 0;

  for (const { upto, rate } of slabs) {
    if (remaining <= 0) break;
    const slabWidth = upto - lowerBound;
    const taxableInSlab = Math.min(remaining, slabWidth);
    tax += taxableInSlab * rate;
    remaining -= taxableInSlab;
    lowerBound = upto;
  }

  return Math.max(0, tax);
};

const round2 = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100;

export const calculateRegime = (
  regime: TaxRegime,
  taxableIncome: number,
  ageBand: AgeBand,
): { baseTax: number; surcharge: number; cess: number; totalTax: number } => {
  const slabs = regime === "new" ? NEW_REGIME_SLABS : OLD_REGIME_SLABS[ageBand];
  const baseTax = calculateSlabTax(taxableIncome, slabs);
  const surcharge = baseTax * getSurchargeRate(taxableIncome, regime);
  const cess = 0.04 * (baseTax + surcharge);
  const totalTax = baseTax + surcharge + cess;

  return {
    baseTax: round2(baseTax),
    surcharge: round2(surcharge),
    cess: round2(cess),
    totalTax: round2(totalTax),
  };
};

export const calculateTakeHome = (input: SalaryInput): CalculationResult => {
  const annualBase = Math.max(0, input.annualBase || 0);
  const monthlyGross = annualBase / 12;
  const annualBasic = annualBase * 0.5;
  const hraRate = input.cityType === "metro" ? 0.5 : 0.4;
  const annualHra = annualBasic * hraRate;
  const annualSpecialAllowance = Math.max(0, annualBase - annualBasic - annualHra);

  const pfEligibleMonthly = Math.min(annualBasic / 12, PF_WAGE_CAP);
  const pfEmployeeAnnual = pfEligibleMonthly * PF_RATE * 12;
  const pfEmployerAnnual = pfEmployeeAnnual; // mirrored for visibility, not deducted from take-home

  const professionalTaxAnnual =
    (input.cityType === "metro" ? PROFESSIONAL_TAX_METRO : PROFESSIONAL_TAX_NON_METRO) *
    12;

  const otherDeductions = Math.max(0, input.otherDeductions || 0);
  const deductionsTotal = STANDARD_DEDUCTION + pfEmployeeAnnual + otherDeductions;

  const taxableIncome = Math.max(0, annualBase - deductionsTotal);

  const mapRegime = (regime: TaxRegime): RegimeResult => {
    const { baseTax, surcharge, cess, totalTax } = calculateRegime(
      regime,
      taxableIncome,
      input.ageBand,
    );

    const monthlyTax = totalTax / 12;
    const annualTakeHome = annualBase - (pfEmployeeAnnual + professionalTaxAnnual + totalTax);
    const monthlyTakeHome = annualTakeHome / 12;
    const effectiveTaxRate =
      annualBase > 0 ? (totalTax / annualBase) * 100 : 0;

    return {
      regime,
      taxableIncome: round2(taxableIncome),
      baseTax,
      surcharge,
      cess,
      totalTax,
      monthlyTax: round2(monthlyTax),
      annualTakeHome: round2(annualTakeHome),
      monthlyTakeHome: round2(monthlyTakeHome),
      effectiveTaxRate: round2(effectiveTaxRate),
    };
  };

  const oldRegime = mapRegime("old");
  const newRegime = mapRegime("new");
  const recommended = newRegime.totalTax <= oldRegime.totalTax ? "new" : "old";

  return {
    input,
    breakdown: {
      annualGross: annualBase,
      monthlyGross,
      annualBasic,
      annualHra,
      annualSpecialAllowance,
      pfEmployeeAnnual,
      pfEmployerAnnual,
      professionalTaxAnnual,
      standardDeduction: STANDARD_DEDUCTION,
      otherDeductions,
      deductionsTotal,
    },
    oldRegime,
    newRegime,
    recommended,
  };
};

