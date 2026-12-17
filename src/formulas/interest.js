/**
 * Simple and Compound Interest calculation module.
 */

export function calculateInterest({ principal, annualRate, tenureYears, type = 'compound', compoundingFrequency = 1 }) {
  const p = Number(principal);
  const r = Number(annualRate);
  const t = Number(tenureYears);
  const m = Number(compoundingFrequency);

  if (p <= 0 || t <= 0) {
    return {
      principal: 0,
      interest: 0,
      totalAmount: 0,
      schedule: [],
    };
  }

  let interest = 0;
  let totalAmount = 0;
  let schedule = [];

  if (type === 'simple') {
    interest = (p * r * t) / 100;
    totalAmount = p + interest;

    for (let yr = 1; yr <= Math.ceil(t); yr++) {
      const yrFrac = Math.min(t, yr);
      const intAtYr = (p * r * yrFrac) / 100;
      schedule.push({
        year: yr,
        principal: Math.round(p),
        interest: Math.round(intAtYr),
        total: Math.round(p + intAtYr),
      });
    }
  } else {
    const ratePerPeriod = r / (100 * m);
    const totalPeriods = m * t;
    totalAmount = p * Math.pow(1 + ratePerPeriod, totalPeriods);
    interest = Math.max(0, totalAmount - p);

    for (let yr = 1; yr <= Math.ceil(t); yr++) {
      const periodFraction = Math.min(t, yr);
      const valAtYr = p * Math.pow(1 + ratePerPeriod, m * periodFraction);
      schedule.push({
        year: yr,
        principal: Math.round(p),
        interest: Math.round(valAtYr - p),
        total: Math.round(valAtYr),
      });
    }
  }

  return {
    principal: Math.round(p),
    interest: Math.round(interest),
    totalAmount: Math.round(totalAmount),
    schedule,
  };
}
