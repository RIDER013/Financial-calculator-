/**
 * Registry of all calculators with clean default inputs (no demo numbers).
 */
import { calculateEMI } from './formulas/emi';
import { calculateSIP } from './formulas/sip';
import { calculateSWP } from './formulas/swp';
import { calculateLumpsum } from './formulas/lumpsum';
import { calculateFD } from './formulas/fd';
import { calculateRD } from './formulas/rd';
import { calculatePPF } from './formulas/ppf';
import { calculateGST } from './formulas/gst';
import { calculateInterest } from './formulas/interest';
import { calculateLoanCompare } from './formulas/loanCompare';
import { calculateLoanAffordability } from './formulas/loanAffordability';

export const CALCULATORS: Record<string, any> = {
  emi: {
    id: 'emi',
    name: 'EMI Calculator',
    icon: 'CreditCard',
    description: 'Calculate monthly loan EMI, interest, and amortization schedule.',
    defaultInputs: {
      principal: '',
      annualRate: '',
      tenureYears: '',
      extraMonthly: '',
      prepaymentAmount: '',
      prepaymentMonth: '1',
    },
    calculate: (inputs: any) => {
      const res = calculateEMI({
        principal: Number(inputs.principal || 0),
        annualRate: Number(inputs.annualRate || 0),
        tenureYears: Number(inputs.tenureYears || 0),
        extraMonthly: Number(inputs.extraMonthly || 0),
        prepaymentAmount: Number(inputs.prepaymentAmount || 0),
        prepaymentMonth: Number(inputs.prepaymentMonth || 1),
      });
      return {
        mainTitle: 'Monthly EMI',
        mainValue: res.emi,
        isCurrency: true,
        summaryItems: [
          { label: 'Principal Amount', value: Number(inputs.principal || 0), isCurrency: true },
          { label: 'Total Interest', value: res.totalInterest, isCurrency: true },
          { label: 'Total Payment', value: res.totalPayment, isCurrency: true },
          ...(res.savedInterest > 0 ? [{ label: 'Interest Saved', value: res.savedInterest, isCurrency: true }] : []),
          ...(res.savedMonths > 0 ? [{ label: 'Tenure Reduced', value: `${res.savedMonths} months` }] : []),
        ],
        chartData: [
          { label: 'Principal', value: Number(inputs.principal || 0), color: '#3B82F6' },
          { label: 'Interest', value: res.totalInterest, color: '#10B981' },
        ],
        schedule: res.schedule,
        scheduleHeaders: ['Month', 'Beginning Balance', 'EMI', 'Principal', 'Interest', 'Extra Payment', 'Ending Balance'],
        scheduleMapper: (row: any) => [row.month, row.beginningBalance, row.emi, row.principal, row.interest, row.extra, row.endingBalance],
      };
    },
  },
  sip: {
    id: 'sip',
    name: 'SIP Calculator',
    icon: 'TrendingUp',
    description: 'Estimate returns on your Systematic Investment Plan (SIP).',
    defaultInputs: {
      monthlyInvestment: '',
      annualRate: '',
      tenureYears: '',
      yearlyStepUpPercent: '',
    },
    calculate: (inputs: any) => {
      const res = calculateSIP({
        monthlyInvestment: Number(inputs.monthlyInvestment || 0),
        annualRate: Number(inputs.annualRate || 0),
        tenureYears: Number(inputs.tenureYears || 0),
        yearlyStepUpPercent: Number(inputs.yearlyStepUpPercent || 0),
      });
      return {
        mainTitle: 'Total Future Value',
        mainValue: res.totalValue,
        isCurrency: true,
        summaryItems: [
          { label: 'Invested Amount', value: res.investedAmount, isCurrency: true },
          { label: 'Estimated Returns', value: res.estimatedReturns, isCurrency: true },
          { label: 'Total Value', value: res.totalValue, isCurrency: true },
        ],
        chartData: [
          { label: 'Invested', value: res.investedAmount, color: '#3B82F6' },
          { label: 'Returns', value: res.estimatedReturns, color: '#10B981' },
        ],
        schedule: res.schedule,
        scheduleHeaders: ['Year', 'Monthly Inv', 'Year Invested', 'Total Invested', 'Wealth Gained', 'Total Value'],
        scheduleMapper: (row: any) => [row.year, row.monthlyInvestment, row.invested, row.totalInvested, row.wealthGained, row.value],
      };
    },
  },
  swp: {
    id: 'swp',
    name: 'SWP Calculator',
    icon: 'ArrowDownLeft',
    description: 'Calculate regular monthly withdrawals from your investment corpus.',
    defaultInputs: {
      initialCorpus: '',
      monthlyWithdrawal: '',
      annualRate: '',
      tenureYears: '',
    },
    calculate: (inputs: any) => {
      const res = calculateSWP({
        initialCorpus: Number(inputs.initialCorpus || 0),
        monthlyWithdrawal: Number(inputs.monthlyWithdrawal || 0),
        annualRate: Number(inputs.annualRate || 0),
        tenureYears: Number(inputs.tenureYears || 0),
      });
      return {
        mainTitle: 'Final Corpus Balance',
        mainValue: res.finalBalance,
        isCurrency: true,
        summaryItems: [
          { label: 'Initial Corpus', value: Number(inputs.initialCorpus || 0), isCurrency: true },
          { label: 'Total Withdrawn', value: res.totalWithdrawn, isCurrency: true },
          { label: 'Total Earnings', value: res.totalEarnings, isCurrency: true },
          ...(res.exhaustedMonth ? [{ label: 'Corpus Exhausted At', value: `Month ${res.exhaustedMonth}` }] : []),
        ],
        chartData: [
          { label: 'Withdrawn', value: res.totalWithdrawn, color: '#EF4444' },
          { label: 'Remaining', value: res.finalBalance, color: '#3B82F6' },
        ],
        schedule: res.schedule,
        scheduleHeaders: ['Year', 'Yearly Withdrawal', 'Remaining Balance'],
        scheduleMapper: (row: any) => [row.year, row.withdrawal, row.balance],
      };
    },
  },
  lumpsum: {
    id: 'lumpsum',
    name: 'Lumpsum Calculator',
    icon: 'DollarSign',
    description: 'Calculate one-time investment growth with compound frequency.',
    defaultInputs: {
      principal: '',
      annualRate: '',
      tenureYears: '',
      compoundingFrequency: '1',
    },
    calculate: (inputs: any) => {
      const res = calculateLumpsum({
        principal: Number(inputs.principal || 0),
        annualRate: Number(inputs.annualRate || 0),
        tenureYears: Number(inputs.tenureYears || 0),
        compoundingFrequency: Number(inputs.compoundingFrequency || 1),
      });
      return {
        mainTitle: 'Total Maturity Value',
        mainValue: res.totalValue,
        isCurrency: true,
        summaryItems: [
          { label: 'Invested Amount', value: res.investedAmount, isCurrency: true },
          { label: 'Estimated Returns', value: res.estimatedReturns, isCurrency: true },
          { label: 'Maturity Value', value: res.totalValue, isCurrency: true },
        ],
        chartData: [
          { label: 'Invested', value: res.investedAmount, color: '#3B82F6' },
          { label: 'Returns', value: res.estimatedReturns, color: '#10B981' },
        ],
        schedule: res.schedule,
        scheduleHeaders: ['Year', 'Invested', 'Wealth Gained', 'Total Value'],
        scheduleMapper: (row: any) => [row.year, row.invested, row.wealthGained, row.value],
      };
    },
  },
  fd: {
    id: 'fd',
    name: 'FD Calculator',
    icon: 'Shield',
    description: 'Fixed Deposit calculator with tenure in years, months, days.',
    defaultInputs: {
      principal: '',
      annualRate: '',
      years: '',
      months: '',
      days: '',
      compoundingFrequency: '4',
    },
    calculate: (inputs: any) => {
      const res = calculateFD({
        principal: Number(inputs.principal || 0),
        annualRate: Number(inputs.annualRate || 0),
        years: Number(inputs.years || 0),
        months: Number(inputs.months || 0),
        days: Number(inputs.days || 0),
        compoundingFrequency: Number(inputs.compoundingFrequency || 4),
      });
      return {
        mainTitle: 'Maturity Amount',
        mainValue: res.maturityAmount,
        isCurrency: true,
        summaryItems: [
          { label: 'Invested Principal', value: res.investedAmount, isCurrency: true },
          { label: 'Interest Earned', value: res.interestEarned, isCurrency: true },
          { label: 'Maturity Amount', value: res.maturityAmount, isCurrency: true },
        ],
        chartData: [
          { label: 'Principal', value: res.investedAmount, color: '#3B82F6' },
          { label: 'Interest', value: res.interestEarned, color: '#10B981' },
        ],
        schedule: res.schedule,
        scheduleHeaders: ['Year', 'Principal', 'Interest Earned', 'Maturity Value'],
        scheduleMapper: (row: any) => [row.year, row.principal, row.interest, row.maturity],
      };
    },
  },
  rd: {
    id: 'rd',
    name: 'RD Calculator',
    icon: 'Repeat',
    description: 'Recurring Deposit calculator with Indian bank quarterly compounding.',
    defaultInputs: {
      monthlyDeposit: '',
      annualRate: '',
      tenureMonths: '',
    },
    calculate: (inputs: any) => {
      const res = calculateRD({
        monthlyDeposit: Number(inputs.monthlyDeposit || 0),
        annualRate: Number(inputs.annualRate || 0),
        tenureMonths: Number(inputs.tenureMonths || 0),
      });
      return {
        mainTitle: 'Maturity Amount',
        mainValue: res.maturityAmount,
        isCurrency: true,
        summaryItems: [
          { label: 'Total Invested', value: res.investedAmount, isCurrency: true },
          { label: 'Interest Earned', value: res.interestEarned, isCurrency: true },
          { label: 'Maturity Amount', value: res.maturityAmount, isCurrency: true },
        ],
        chartData: [
          { label: 'Invested', value: res.investedAmount, color: '#3B82F6' },
          { label: 'Interest', value: res.interestEarned, color: '#10B981' },
        ],
        schedule: res.schedule,
        scheduleHeaders: ['Year', 'Months Completed', 'Total Invested', 'Maturity Value'],
        scheduleMapper: (row: any) => [row.year, row.monthsCompleted, row.invested, row.maturity],
      };
    },
  },
  ppf: {
    id: 'ppf',
    name: 'PPF Calculator',
    icon: 'Award',
    description: 'Public Provident Fund 15-year tax-free growth calculator.',
    defaultInputs: {
      yearlyDeposit: '',
      annualRate: '',
      tenureYears: '15',
    },
    calculate: (inputs: any) => {
      const res = calculatePPF({
        yearlyDeposit: Number(inputs.yearlyDeposit || 0),
        annualRate: Number(inputs.annualRate || 0),
        tenureYears: Number(inputs.tenureYears || 15),
      });
      return {
        mainTitle: 'Maturity Value',
        mainValue: res.maturityValue,
        isCurrency: true,
        summaryItems: [
          { label: 'Total Invested', value: res.totalInvested, isCurrency: true },
          { label: 'Total Interest', value: res.totalInterest, isCurrency: true },
          { label: 'Maturity Value', value: res.maturityValue, isCurrency: true },
          ...(res.isOverLimit ? [{ label: 'Warning', value: 'Exceeds ₹1.5L yearly PPF limit!' }] : []),
        ],
        chartData: [
          { label: 'Invested', value: res.totalInvested, color: '#3B82F6' },
          { label: 'Interest', value: res.totalInterest, color: '#10B981' },
        ],
        schedule: res.schedule,
        scheduleHeaders: ['Year', 'Opening Balance', 'Deposit', 'Interest', 'Closing Balance'],
        scheduleMapper: (row: any) => [row.year, row.opening, row.deposit, row.interest, row.closing],
      };
    },
  },
  gst: {
    id: 'gst',
    name: 'GST Calculator',
    icon: 'Percent',
    description: 'Calculate GST add/remove with CGST & SGST breakdown.',
    defaultInputs: {
      amount: '',
      gstRate: '18',
      mode: 'add',
    },
    calculate: (inputs: any) => {
      const res = calculateGST({
        amount: Number(inputs.amount || 0),
        gstRate: Number(inputs.gstRate || 0),
        mode: inputs.mode,
      });
      return {
        mainTitle: 'Total Amount',
        mainValue: res.totalAmount,
        isCurrency: true,
        summaryItems: [
          { label: 'Base Amount', value: res.baseAmount, isCurrency: true },
          { label: 'GST Amount', value: res.gstAmount, isCurrency: true },
          { label: 'CGST Split', value: res.cgst, isCurrency: true },
          { label: 'SGST Split', value: res.sgst, isCurrency: true },
          { label: 'Total Amount', value: res.totalAmount, isCurrency: true },
        ],
        chartData: [
          { label: 'Base', value: res.baseAmount, color: '#3B82F6' },
          { label: 'GST', value: res.gstAmount, color: '#10B981' },
        ],
        schedule: [],
        scheduleHeaders: [],
        scheduleMapper: () => [],
      };
    },
  },
  interest: {
    id: 'interest',
    name: 'Interest Calculator',
    icon: 'PieChart',
    description: 'Simple and Compound interest calculator with frequency options.',
    defaultInputs: {
      principal: '',
      annualRate: '',
      tenureYears: '',
      type: 'compound',
      compoundingFrequency: '1',
    },
    calculate: (inputs: any) => {
      const res = calculateInterest({
        principal: Number(inputs.principal || 0),
        annualRate: Number(inputs.annualRate || 0),
        tenureYears: Number(inputs.tenureYears || 0),
        type: inputs.type,
        compoundingFrequency: Number(inputs.compoundingFrequency || 1),
      });
      return {
        mainTitle: 'Total Amount',
        mainValue: res.totalAmount,
        isCurrency: true,
        summaryItems: [
          { label: 'Principal', value: res.principal, isCurrency: true },
          { label: 'Interest Earned', value: res.interest, isCurrency: true },
          { label: 'Total Amount', value: res.totalAmount, isCurrency: true },
        ],
        chartData: [
          { label: 'Principal', value: res.principal, color: '#3B82F6' },
          { label: 'Interest', value: res.interest, color: '#10B981' },
        ],
        schedule: res.schedule,
        scheduleHeaders: ['Year', 'Principal', 'Interest', 'Total'],
        scheduleMapper: (row: any) => [row.year, row.principal, row.interest, row.total],
      };
    },
  },
  loanAffordability: {
    id: 'loanAffordability',
    name: 'Loan Affordability',
    icon: 'Wallet',
    description: 'Estimate a manageable EMI and approximate loan amount from monthly income and expenses.',
    defaultInputs: {
      monthlyIncome: '',
      monthlyExpenses: '',
      existingEMI: '',
      annualRate: '',
      tenureYears: '',
    },
    calculate: (inputs: any) => {
      const res = calculateLoanAffordability({
        monthlyIncome: Number(inputs.monthlyIncome || 0),
        monthlyExpenses: Number(inputs.monthlyExpenses || 0),
        existingEMI: Number(inputs.existingEMI || 0),
        annualRate: Number(inputs.annualRate || 0),
        tenureYears: Number(inputs.tenureYears || 0),
      });
      return {
        mainTitle: 'Affordable Monthly EMI (Estimate)',
        mainValue: res.affordableEMI,
        isCurrency: true,
        summaryItems: [
          { label: 'Approx. Loan Amount', value: res.loanAmount, isCurrency: true },
          { label: 'Income-Based EMI Limit', value: res.incomeBasedLimit, isCurrency: true },
          { label: 'Available Monthly Surplus', value: res.monthlySurplus, isCurrency: true },
          { label: 'Existing EMI', value: Number(inputs.existingEMI || 0), isCurrency: true },
          { label: 'Tenure', value: res.months + ' months' },
        ],
        chartData: [],
        schedule: [],
        scheduleHeaders: [],
        scheduleMapper: () => [],
      };
    },
  },
  loanCompare: {
    id: 'loanCompare',
    name: 'Loan Compare',
    icon: 'GitCompare',
    description: 'Compare two loans side-by-side to find the best savings.',
    defaultInputs: {
      l1Principal: '',
      l1Rate: '',
      l1Tenure: '',
      l2Principal: '',
      l2Rate: '',
      l2Tenure: '',
    },
    calculate: (inputs: any) => {
      const res = calculateLoanCompare({
        loan1: { principal: inputs.l1Principal || 0, annualRate: inputs.l1Rate || 0, tenureYears: inputs.l1Tenure || 0 },
        loan2: { principal: inputs.l2Principal || 0, annualRate: inputs.l2Rate || 0, tenureYears: inputs.l2Tenure || 0 },
      });
      return {
        mainTitle: 'Comparison Verdict',
        mainValue: res.comparisonText,
        isCurrency: false,
        summaryItems: [
          { label: 'Loan 1 EMI', value: res.loan1.emi, isCurrency: true },
          { label: 'Loan 1 Total Interest', value: res.loan1.totalInterest, isCurrency: true },
          { label: 'Loan 2 EMI', value: res.loan2.emi, isCurrency: true },
          { label: 'Loan 2 Total Interest', value: res.loan2.totalInterest, isCurrency: true },
        ],
        chartData: [
          { label: 'Loan 1 Interest', value: res.loan1.totalInterest, color: '#3B82F6' },
          { label: 'Loan 2 Interest', value: res.loan2.totalInterest, color: '#EF4444' },
        ],
        schedule: [],
        scheduleHeaders: [],
        scheduleMapper: () => [],
      };
    },
  },
};
