/**
 * Test suite verifying required calculation values.
 */
import { calculateEMI } from './emi';
import { calculateSIP } from './sip';
import { calculateLumpsum } from './lumpsum';
import { calculateGST } from './gst';
import { calculateSWP } from './swp';
import { calculatePPF } from './ppf';
import { calculateLoanAffordability } from './loanAffordability';
import { getReply } from '../screens/Assistant';

export function runFormulaTests() {
  const results = [];

  const emiRes = calculateEMI({ principal: 1000000, annualRate: 9, tenureYears: 20 });
  const emiPassed = Math.abs(emiRes.emi - 8997) <= 5;
  results.push({ name: 'EMI Test (10L @ 9% for 20Y -> ~8997)', passed: emiPassed, got: emiRes.emi, expected: 8997 });

  const sipRes = calculateSIP({ monthlyInvestment: 5000, annualRate: 12, tenureYears: 10 });
  const sipPassed = Math.abs(sipRes.totalValue - 1161695) <= 500;
  results.push({ name: 'SIP Test (5K/mo @ 12% for 10Y -> ~11.61L)', passed: sipPassed, got: sipRes.totalValue, expected: 1161695 });

  const lumpRes = calculateLumpsum({ principal: 100000, annualRate: 10, tenureYears: 5, compoundingFrequency: 1 });
  const lumpPassed = Math.abs(lumpRes.totalValue - 161051) <= 5;
  results.push({ name: 'Lumpsum Test (1L @ 10% for 5Y -> 161,051)', passed: lumpPassed, got: lumpRes.totalValue, expected: 161051 });

  const gstRes = calculateGST({ amount: 1000, gstRate: 18, mode: 'add' });
  const gstPassed = Math.abs(gstRes.totalAmount - 1180) <= 0.1;
  results.push({ name: 'GST Test (1000 + 18% -> 1180)', passed: gstPassed, got: gstRes.totalAmount, expected: 1180 });

  const swpRes = calculateSWP({ initialCorpus: 1000000, monthlyWithdrawal: 20000, annualRate: 8, tenureYears: 10 });
  const swpPassed = swpRes.exhaustedMonth === 62 && swpRes.finalBalance === 0;
  results.push({ name: 'SWP Test (10L corpus, 20K/month, 8% -> exhausted in month 62)', passed: swpPassed, got: swpRes.exhaustedMonth, expected: 62 });

  // Assumption: 1.5L is deposited by 5 April each year; rate remains 7.1%.
  const ppfRes = calculatePPF({ yearlyDeposit: 150000, annualRate: 7.1, tenureYears: 15 });
  const ppfPassed = ppfRes.totalInvested === 2250000 &&
    ppfRes.maturityValue === 4068208 &&
    ppfRes.totalInterest === 1818208;
  results.push({ name: 'PPF Test (1.5L yearly by 5 April, 7.1%, 15Y)', passed: ppfPassed, got: ppfRes.maturityValue, expected: 4068208 });

  const ppfMinRes = calculatePPF({ yearlyDeposit: 499, annualRate: 7.1, tenureYears: 15 });
  const ppfMinPassed = ppfMinRes.maturityValue === 0 && ppfMinRes.schedule.length === 0;
  results.push({ name: 'PPF minimum deposit validation (below ₹500)', passed: ppfMinPassed, got: ppfMinRes.maturityValue, expected: 0 });

  const affordabilityRes = calculateLoanAffordability({ monthlyIncome: 100000, monthlyExpenses: 40000, existingEMI: 5000, annualRate: 9, tenureYears: 20 });
  const affordabilityPassed = affordabilityRes.affordableEMI === 35000 &&
    Math.abs(affordabilityRes.loanAmount - 3890073) <= 1;
  results.push({ name: 'Loan Affordability Test (100K income, 40K expenses, 5K existing EMI, 9%, 20Y)', passed: affordabilityPassed, got: affordabilityRes, expected: { affordableEMI: 35000, loanAmount: 3890073 } });

  const arithmeticReply = getReply('2+2');
  results.push({ name: 'Assistant arithmetic reply', passed: arithmeticReply === 'Result: 4', got: arithmeticReply, expected: 'Result: 4' });

  const greetingReply = getReply('hi');
  results.push({ name: 'Assistant greeting reply', passed: greetingReply === 'Hello! I am Assistant. Ask me about financial calculators or how to use Finora Calc.', got: greetingReply, expected: 'Hello! I am Assistant. Ask me about financial calculators or how to use Finora Calc.' });

  const creditCardReply = getReply('What is a credit card?');
  results.push({ name: 'Assistant whole-word RD matching', passed: !creditCardReply.startsWith('RD means'), got: creditCardReply, expected: 'Must not return the RD answer' });

  const affordabilityReply = getReply('loan affordability');
  results.push({ name: 'Assistant Loan Affordability reply', passed: affordabilityReply.includes('40%') && affordabilityReply.includes('Loan Affordability calculator'), got: affordabilityReply, expected: 'Affordability guidance with calculator direction' });

  const allPassed = results.every(r => r.passed);
  console.log('Formula Test Suite Results:', results);
  return { allPassed, results };
}
