/**
 * Test suite verifying required calculation values.
 */
import { calculateEMI } from './emi';
import { calculateSIP } from './sip';
import { calculateLumpsum } from './lumpsum';
import { calculateGST } from './gst';
import { calculateSWP } from './swp';

export function runFormulaTests() {
  const results = [];

  // EMI test: 10,00,000 at 9% for 20 years = ~8,997
  const emiRes = calculateEMI({ principal: 1000000, annualRate: 9, tenureYears: 20 });
  const emiPassed = Math.abs(emiRes.emi - 8997) <= 5;
  results.push({ name: 'EMI Test (10L @ 9% for 20Y -> ~8997)', passed: emiPassed, got: emiRes.emi, expected: 8997 });

  // SIP test: 5,000/mo at 12% for 10 years = ~11,61,695 (annuity-due)
  const sipRes = calculateSIP({ monthlyInvestment: 5000, annualRate: 12, tenureYears: 10 });
  const sipPassed = Math.abs(sipRes.totalValue - 1161695) <= 500;
  results.push({ name: 'SIP Test (5K/mo @ 12% for 10Y -> ~11.61L)', passed: sipPassed, got: sipRes.totalValue, expected: 1161695 });

  // Lumpsum test: 1,00,000 at 10% yearly for 5 years = 1,61,051
  const lumpRes = calculateLumpsum({ principal: 100000, annualRate: 10, tenureYears: 5, compoundingFrequency: 1 });
  const lumpPassed = Math.abs(lumpRes.totalValue - 161051) <= 5;
  results.push({ name: 'Lumpsum Test (1L @ 10% for 5Y -> 161,051)', passed: lumpPassed, got: lumpRes.totalValue, expected: 161051 });

  // GST test: 1,000 + 18% = 1,180
  const gstRes = calculateGST({ amount: 1000, gstRate: 18, mode: 'add' });
  const gstPassed = Math.abs(gstRes.totalAmount - 1180) <= 0.1;
  results.push({ name: 'GST Test (1000 + 18% -> 1180)', passed: gstPassed, got: gstRes.totalAmount, expected: 1180 });

  // SWP test: 10L corpus, 20K monthly withdrawal, 8% annual return.
  // Applying monthly return before end-of-month withdrawal exhausts in month 62.
  const swpRes = calculateSWP({
    initialCorpus: 1000000,
    monthlyWithdrawal: 20000,
    annualRate: 8,
    tenureYears: 10,
  });
  const swpPassed = swpRes.exhaustedMonth === 62 && swpRes.finalBalance === 0;
  results.push({
    name: 'SWP Test (10L corpus, 20K/month, 8% -> exhausted in month 62)',
    passed: swpPassed,
    got: swpRes.exhaustedMonth,
    expected: 62,
  });

  const allPassed = results.every(r => r.passed);
  console.log('Formula Test Suite Results:', results);
  return { allPassed, results };
}
