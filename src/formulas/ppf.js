/**
 * PPF (Public Provident Fund) calculation with yearly compound interest and limit warning check.
 */
import { CONFIG } from '../config';

export function calculatePPF({ yearlyDeposit, annualRate, tenureYears = 15 }) {
  const p = Number(yearlyDeposit);
  const r = Number(annualRate);
  const years = Math.round(Number(tenureYears));

  if (p <= 0 || years <= 0) {
    return {
      totalInvested: 0,
      totalInterest: 0,
      maturityValue: 0,
      isOverLimit: false,
      schedule: [],
    };
  }

  const isOverLimit = p > CONFIG.ppfYearlyLimit;
  let balance = 0;
  let totalInvested = 0;
  let schedule = [];

  for (let yr = 1; yr <= years; yr++) {
    totalInvested += p;
    // PPF interest is calculated on lowest balance between 5th and end of month, compounded yearly.
    // Standard approximation: interest on (opening balance + deposit)
    const openingBalance = balance;
    const interest = (openingBalance + p) * (r / 100);
    balance = openingBalance + p + interest;

    schedule.push({
      year: yr,
      opening: Math.round(openingBalance),
      deposit: Math.round(p),
      interest: Math.round(interest),
      closing: Math.round(balance),
    });
  }

  const totalInterest = Math.max(0, balance - totalInvested);

  return {
    totalInvested: Math.round(totalInvested),
    totalInterest: Math.round(totalInterest),
    maturityValue: Math.round(balance),
    isOverLimit,
    schedule,
  };
}
