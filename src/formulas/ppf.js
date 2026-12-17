/**
 * PPF estimate using the scheme's monthly-balance interest rule.
 *
 * Assumption: the same yearly deposit is made by 5 April in every
 * financial year, so it qualifies for all 12 months. The entered
 * annual rate is held constant for the full tenure.
 *
 * PPF interest is calculated monthly on the lowest balance from the
 * close of the 5th through month-end, then credited at financial-year end.
 */
import { CONFIG } from '../config';

export function calculatePPF({ yearlyDeposit, annualRate, tenureYears = 15 }) {
  const p = Number(yearlyDeposit);
  const r = Number(annualRate);
  const years = Math.round(Number(tenureYears));

  const invalidResult = {
    totalInvested: 0,
    totalInterest: 0,
    maturityValue: 0,
    isOverLimit: false,
    schedule: [],
  };

  if (
    !Number.isFinite(p) ||
    !Number.isFinite(r) ||
    !Number.isFinite(years) ||
    p < 500 ||
    r < 0 ||
    years <= 0
  ) {
    return invalidResult;
  }

  const isOverLimit = p > CONFIG.ppfYearlyLimit;
  let balance = 0;
  let totalInvested = 0;
  const schedule = [];

  for (let yr = 1; yr <= years; yr++) {
    const openingBalance = balance;
    totalInvested += p;

    // Deposit is assumed to be made by 5 April. The eligible balance
    // therefore earns 1/12 of the annual rate in each of the 12 months.
    const eligibleMonthlyBalance = openingBalance + p;
    const monthlyInterest = eligibleMonthlyBalance * (r / 100) / 12;
    const yearlyInterest = Math.round(monthlyInterest * 12);

    // Interest is credited once at the end of the financial year.
    balance = eligibleMonthlyBalance + yearlyInterest;

    schedule.push({
      year: yr,
      opening: Math.round(openingBalance),
      deposit: Math.round(p),
      interest: yearlyInterest,
      closing: Math.round(balance),
    });
  }

  const totalInterest = balance - totalInvested;

  return {
    totalInvested: Math.round(totalInvested),
    totalInterest: Math.round(totalInterest),
    maturityValue: Math.round(balance),
    isOverLimit,
    schedule,
  };
}
