/**
 * SWP (Systematic Withdrawal Plan) calculation.
 * Assumes monthly returns are applied before end-of-month withdrawals.
 */

export function calculateSWP({ initialCorpus, monthlyWithdrawal, annualRate, tenureYears }) {
  const corpus = Number(initialCorpus);
  const withdrawal = Number(monthlyWithdrawal);
  const r = Number(annualRate);
  const years = Number(tenureYears);
  const totalMonths = Math.round(years * 12);

  if (corpus <= 0 || totalMonths <= 0) {
    return {
      finalBalance: 0,
      totalWithdrawn: 0,
      totalEarnings: 0,
      exhaustedMonth: null,
      schedule: [],
    };
  }

  const i = r / 12 / 100;
  let balance = corpus;
  let totalWithdrawn = 0;
  let schedule = [];
  let exhaustedMonth = null;
  let yearWithdrawn = 0;

  for (let m = 1; m <= totalMonths; m++) {
    if (balance <= 0) {
      if (!exhaustedMonth) exhaustedMonth = m - 1;
      break;
    }

    // Apply monthly return before the end-of-month withdrawal.
    const interest = balance * i;
    balance += interest;

    const actualWithdrawal = Math.min(balance, withdrawal);
    balance -= actualWithdrawal;
    totalWithdrawn += actualWithdrawal;
    yearWithdrawn += actualWithdrawal;

    if (m % 12 === 0 || m === totalMonths) {
      schedule.push({
        year: Math.ceil(m / 12),
        month: m,
        withdrawal: Math.round(yearWithdrawn),
        balance: Math.round(Math.max(0, balance)),
      });
      yearWithdrawn = 0;
    }

    if (balance <= 0 && !exhaustedMonth) {
      exhaustedMonth = m;
    }
  }

  const finalBalance = Math.max(0, balance);
  const totalEarnings = Math.max(0, finalBalance + totalWithdrawn - corpus);

  return {
    finalBalance: Math.round(finalBalance),
    totalWithdrawn: Math.round(totalWithdrawn),
    totalEarnings: Math.round(totalEarnings),
    exhaustedMonth,
    schedule,
  };
}
