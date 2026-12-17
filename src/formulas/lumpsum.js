/**
 * Lumpsum calculation with compounding frequency selector.
 * Formula: A = P * (1 + R / (100 * m)) ^ (m * t)
 * m: compounding frequency per year (1=yearly, 2=half-yearly, 4=quarterly, 12=monthly, 365=daily)
 */

export function calculateLumpsum({ principal, annualRate, tenureYears, compoundingFrequency = 1 }) {
  const p = Number(principal);
  const r = Number(annualRate);
  const t = Number(tenureYears);
  const m = Number(compoundingFrequency);

  if (p <= 0 || t <= 0) {
    return {
      investedAmount: 0,
      estimatedReturns: 0,
      totalValue: 0,
      schedule: [],
    };
  }

  const ratePerPeriod = r / (100 * m);
  const totalPeriods = m * t;
  const totalValue = p * Math.pow(1 + ratePerPeriod, totalPeriods);
  const estimatedReturns = Math.max(0, totalValue - p);

  // Yearly schedule breakdown
  let schedule = [];
  for (let yr = 1; yr <= t; yr++) {
    const valAtYr = p * Math.pow(1 + ratePerPeriod, m * yr);
    schedule.push({
      year: yr,
      invested: Math.round(p),
      wealthGained: Math.round(valAtYr - p),
      value: Math.round(valAtYr),
    });
  }

  return {
    investedAmount: Math.round(p),
    estimatedReturns: Math.round(estimatedReturns),
    totalValue: Math.round(totalValue),
    schedule,
  };
}
