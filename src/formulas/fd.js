/**
 * Fixed Deposit (FD) calculation with years, months, days tenure and quarterly compounding.
 */

export function calculateFD({ principal, annualRate, years = 0, months = 0, days = 0, compoundingFrequency = 4 }) {
  const p = Number(principal);
  const r = Number(annualRate);
  const totalYears = Number(years) + Number(months) / 12 + Number(days) / 365;
  const m = Number(compoundingFrequency);

  if (p <= 0 || totalYears <= 0) {
    return {
      investedAmount: 0,
      interestEarned: 0,
      maturityAmount: 0,
      schedule: [],
    };
  }

  const ratePerPeriod = r / (100 * m);
  const totalPeriods = m * totalYears;
  const maturityAmount = p * Math.pow(1 + ratePerPeriod, totalPeriods);
  const interestEarned = Math.max(0, maturityAmount - p);

  // Yearly schedule
  let schedule = [];
  const fullYears = Math.ceil(totalYears);
  for (let yr = 1; yr <= fullYears; yr++) {
    const periodFraction = Math.min(totalYears, yr);
    const valAtYr = p * Math.pow(1 + ratePerPeriod, m * periodFraction);
    schedule.push({
      year: yr,
      principal: Math.round(p),
      interest: Math.round(valAtYr - p),
      maturity: Math.round(valAtYr),
    });
  }

  return {
    investedAmount: Math.round(p),
    interestEarned: Math.round(interestEarned),
    maturityAmount: Math.round(maturityAmount),
    schedule,
  };
}
