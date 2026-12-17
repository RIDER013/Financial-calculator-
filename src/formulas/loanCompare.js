/**
 * Loan Comparison calculation module.
 */
import { calculateEMI } from './emi';

export function calculateLoanCompare({ loan1, loan2 }) {
  const res1 = calculateEMI({
    principal: loan1.principal,
    annualRate: loan1.annualRate,
    tenureYears: loan1.tenureYears,
  });

  const res2 = calculateEMI({
    principal: loan2.principal,
    annualRate: loan2.annualRate,
    tenureYears: loan2.tenureYears,
  });

  const diffInterest = res1.totalInterest - res2.totalInterest;
  let comparisonText = '';

  if (Math.abs(diffInterest) < 1) {
    comparisonText = 'Both loans cost approximately the same in total interest.';
  } else if (diffInterest > 0) {
    comparisonText = `Loan 2 saves you ₹${Math.abs(Math.round(diffInterest)).toLocaleString('en-IN')} in total interest compared to Loan 1!`;
  } else {
    comparisonText = `Loan 1 saves you ₹${Math.abs(Math.round(diffInterest)).toLocaleString('en-IN')} in total interest compared to Loan 2!`;
  }

  return {
    loan1: res1,
    loan2: res2,
    differenceInterest: Math.round(diffInterest),
    comparisonText,
  };
}
