/**
 * SIP calculation with annuity-due and step-up support.
 */

export function calculateSIP({ monthlyInvestment, annualRate, tenureYears, yearlyStepUpPercent = 0 }) {
  let p = Number(monthlyInvestment);
  const r = Number(annualRate);
  const years = Number(tenureYears);
  const stepUp = Number(yearlyStepUpPercent) / 100;

  if (p <= 0 || years <= 0) {
    return {
      investedAmount: 0,
      estimatedReturns: 0,
      totalValue: 0,
      schedule: [],
    };
  }

  const i = r / 12 / 100;
  let totalInvested = 0;
  let totalValue = 0;
  let schedule = [];
  let currentMonthly = p;

  for (let yr = 1; yr <= years; yr++) {
    let yearInvested = 0;
    let yearStartValue = totalValue;

    for (let m = 1; m <= 12; m++) {
      totalInvested += currentMonthly;
      yearInvested += currentMonthly;
      // Annuity due growth: apply monthly return including current month contribution at start of month
      totalValue = (totalValue + currentMonthly) * (1 + i);
    }

    const yearGained = totalValue - yearStartValue - yearInvested;

    schedule.push({
      year: yr,
      monthlyInvestment: Math.round(currentMonthly),
      invested: Math.round(yearInvested),
      totalInvested: Math.round(totalInvested),
      wealthGained: Math.round(totalValue - totalInvested),
      value: Math.round(totalValue),
    });

    // Apply yearly step up for next year
    currentMonthly = currentMonthly * (1 + stepUp);
  }

  const estimatedReturns = Math.max(0, totalValue - totalInvested);

  return {
    investedAmount: Math.round(totalInvested),
    estimatedReturns: Math.round(estimatedReturns),
    totalValue: Math.round(totalValue),
    schedule,
  };
}
