/**
 * EMI Formula calculation with amortization schedule and prepayment support.
 */

export function calculateEMI({ principal, annualRate, tenureYears, extraMonthly = 0, prepaymentAmount = 0, prepaymentMonth = 1 }) {
  const p = Number(principal);
  const rAnnual = Number(annualRate);
  const tenureMonths = Math.round(Number(tenureYears) * 12);

  if (p <= 0 || tenureMonths <= 0) {
    return {
      emi: 0,
      totalPayment: 0,
      totalInterest: 0,
      schedule: [],
      savedMonths: 0,
      savedInterest: 0,
    };
  }

  const r = rAnnual / 12 / 100;

  // Base EMI calculation
  let baseEmi = 0;
  if (r === 0) {
    baseEmi = p / tenureMonths;
  } else {
    const pow = Math.pow(1 + r, tenureMonths);
    baseEmi = (p * r * pow) / (pow - 1);
  }

  // Generate amortization schedule with prepayments / extra monthly
  let balance = p;
  let totalInterest = 0;
  let totalPayment = 0;
  let schedule = [];
  let actualMonths = 0;

  let currentBalance = p;

  for (let m = 1; m <= tenureMonths; m++) {
    if (currentBalance <= 0) break;

    actualMonths++;
    const interestForMonth = currentBalance * r;
    totalInterest += interestForMonth;

    let principalForMonth = baseEmi - interestForMonth;
    let extraPaid = Number(extraMonthly);

    if (m === Number(prepaymentMonth) && Number(prepaymentAmount) > 0) {
      extraPaid += Number(prepaymentAmount);
    }

    let totalPrincipalPaidThisMonth = principalForMonth + extraPaid;
    if (totalPrincipalPaidThisMonth > currentBalance) {
      totalPrincipalPaidThisMonth = currentBalance;
      principalForMonth = currentBalance - extraPaid;
    }

    currentBalance -= totalPrincipalPaidThisMonth;
    totalPayment += (interestForMonth + totalPrincipalPaidThisMonth);

    schedule.push({
      month: m,
      year: Math.ceil(m / 12),
      beginningBalance: currentBalance + totalPrincipalPaidThisMonth,
      emi: Math.round(interestForMonth + principalForMonth),
      principal: Math.round(principalForMonth),
      interest: Math.round(interestForMonth),
      extra: Math.round(extraPaid),
      endingBalance: Math.max(0, Math.round(currentBalance)),
    });
  }

  const standardTotalPayment = baseEmi * tenureMonths;
  const standardTotalInterest = standardTotalPayment - p;
  const savedInterest = Math.max(0, standardTotalInterest - totalInterest);
  const savedMonths = Math.max(0, tenureMonths - actualMonths);

  return {
    emi: Math.round(baseEmi),
    totalPayment: Math.round(totalPayment),
    totalInterest: Math.round(totalInterest),
    schedule,
    actualMonths,
    savedMonths,
    savedInterest: Math.round(savedInterest),
  };
}
