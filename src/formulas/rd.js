/**
 * Recurring Deposit (RD) calculation with quarterly compounding as per Indian banks.
 * Maturity = sum over k=1..n of D * (1 + R/400) ^ (4 * (n - k + 1) / 12)
 */

export function calculateRD({ monthlyDeposit, annualRate, tenureMonths }) {
  const d = Number(monthlyDeposit);
  const r = Number(annualRate);
  const n = Math.round(Number(tenureMonths));

  if (d <= 0 || n <= 0) {
    return {
      investedAmount: 0,
      interestEarned: 0,
      maturityAmount: 0,
      schedule: [],
    };
  }

  let maturityAmount = 0;
  let schedule = [];
  let cumulativeInvested = 0;

  for (let k = 1; k <= n; k++) {
    // Time remaining for this installment in years
    const t = (n - k + 1) / 12;
    // Quarterly compounding formula
    const installmentMaturity = d * Math.pow(1 + r / 400, 4 * t);
    maturityAmount += installmentMaturity;
    cumulativeInvested += d;

    if (k % 12 === 0 || k === n) {
      schedule.push({
        year: Math.ceil(k / 12),
        monthsCompleted: k,
        invested: Math.round(cumulativeInvested),
        maturity: Math.round(maturityAmount),
      });
    }
  }

  const investedAmount = d * n;
  const interestEarned = Math.max(0, maturityAmount - investedAmount);

  return {
    investedAmount: Math.round(investedAmount),
    interestEarned: Math.round(interestEarned),
    maturityAmount: Math.round(maturityAmount),
    schedule,
  };
}
