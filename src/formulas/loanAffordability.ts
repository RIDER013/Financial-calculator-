/**
 * Estimates a cautious loan affordability range from monthly cash flow.
 * Uses a 40% gross-income EMI ceiling and also caps EMI at actual surplus.
 */
export function calculateLoanAffordability({
  monthlyIncome,
  monthlyExpenses,
  existingEMI,
  annualRate,
  tenureYears,
}: {
  monthlyIncome: number;
  monthlyExpenses: number;
  existingEMI: number;
  annualRate: number;
  tenureYears: number;
}) {
  const monthlyRate = annualRate / 1200;
  const months = Math.round(tenureYears * 12);
  const incomeBasedLimit = Math.max(0, monthlyIncome * 0.4 - existingEMI);
  const cashFlowLimit = Math.max(0, monthlyIncome - monthlyExpenses - existingEMI);
  const affordableEMI = Math.min(incomeBasedLimit, cashFlowLimit);
  const loanAmount = months <= 0
    ? 0
    : monthlyRate === 0
      ? affordableEMI * months
      : affordableEMI * (1 - Math.pow(1 + monthlyRate, -months)) / monthlyRate;

  return {
    affordableEMI,
    loanAmount,
    incomeBasedLimit,
    cashFlowLimit,
    monthlySurplus: cashFlowLimit,
    months,
  };
}
