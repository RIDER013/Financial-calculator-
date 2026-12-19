/**
 * Reusable Calculator screen driven by config per calculator with automatic comma formatting and percentage suffix.
 */
import React, { useState, useEffect } from 'react';
import { ArrowLeft, Bookmark, FileText, AlertCircle, Check } from 'lucide-react';
import { CALCULATORS } from '../calculatorsConfig';
import { formatCurrency, formatNumber, formatShort } from '../utils/formatNumber';
import { saveHistoryItem } from '../utils/storage';
import { generateAndSharePDF } from '../utils/pdf';
import { translate, AppLanguage } from '../i18n';

interface CalculatorProps {
  calcId: string;
  initialInputs?: Record<string, any>;
  onBack: () => void;
  currency: string;
  numberFormat: string;
  language: AppLanguage;
}

export function Calculator({ calcId, initialInputs, onBack, currency, numberFormat, language }: CalculatorProps) {
  const t = (value: string) => translate(value, language);
  const calcConfig = CALCULATORS[calcId];
  const [inputs, setInputs] = useState<Record<string, any>>(initialInputs || calcConfig.defaultInputs);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<any>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Run calculation on mount or inputs change
  useEffect(() => {
    handleCalculate(inputs);
  }, [calcId]);

  const validateAndCalculate = (newInputs: Record<string, any>) => {
    const errs: Record<string, string> = {};
    // Validation rules
    Object.keys(newInputs).forEach((key) => {
      const val = newInputs[key];
      if (typeof val === 'string' && val.trim() === '') {
        // Allow blank for optional fields
      } else if (!isNaN(val) && Number(val) < 0) {
        errs[key] = t('Cannot be negative');
      }
    });

    // Rate validation (0-100)
    if (newInputs.annualRate !== undefined && newInputs.annualRate !== '' && (Number(newInputs.annualRate) < 0 || Number(newInputs.annualRate) > 100)) {
      errs.annualRate = t('Rate must be 0-100%');
    }

    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      const res = calcConfig.calculate(newInputs);
      setResult(res);
      return res;
    }
    return null;
  };

  const handleInputChange = (key: string, value: any) => {
    const updated = { ...inputs, [key]: value };
    setInputs(updated);
    validateAndCalculate(updated);
  };

  const handleCalculate = (currentInputs: Record<string, any>) => {
    validateAndCalculate(currentInputs);
  };

  if (!calcConfig) return <div>{t('Calculator not found')}</div>;

  const currentResult = result || calcConfig.calculate(inputs);

  const handleSave = () => {
    saveHistoryItem({
      calculatorId: calcConfig.id,
      calculatorName: calcConfig.name,
      inputs,
      mainResult: currentResult.mainValue,
      isCurrency: currentResult.isCurrency,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handlePDF = async () => {
    const inputSummary: Record<string, any> = {};
    Object.keys(inputs).forEach((k) => {
      inputSummary[k] = inputs[k];
    });

    const resultSummary: Record<string, any> = {};
    currentResult.summaryItems.forEach((item: any) => {
      resultSummary[t(item.label)] = typeof item.value === 'number' && item.isCurrency 
        ? formatCurrency(item.value, currency, numberFormat)
        : item.value;
    });

    await generateAndSharePDF({
      title: t(calcConfig.name),
      inputs: inputSummary,
      results: resultSummary,
      schedule: currentResult.schedule || [],
      currency,
    });
  };

  return (
    <div className="pb-28 px-4 pt-4 max-w-md mx-auto">
      {/* Top Bar */}
      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={onBack}
          className="p-2 rounded-xl bg-theme-surface border border-theme text-theme-main active:scale-95"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="font-bold text-lg text-theme-main">{t(calcConfig.name)}</h2>
          <p className="text-xs text-theme-muted">{t(calcConfig.description)}</p>
        </div>
      </div>

      {/* Input Fields */}
      <div className="bg-theme-card border border-theme p-4 rounded-2xl shadow-sm mb-4 space-y-3">
        {renderInputs(calcConfig.id, inputs, handleInputChange, errors, numberFormat, t)}
      </div>

      {/* Result Card Highlighted with Vibrant Sky Blue */}
      {currentResult && (
        <div className="bg-gradient-to-br from-sky-500 via-sky-600 to-teal-500 text-white p-5 rounded-2xl shadow-xl mb-4 border border-sky-300/50">
          <p className="text-xs text-sky-100 font-medium uppercase tracking-wider">{t(currentResult.mainTitle)}</p>
          <div className="text-3xl font-extrabold mt-1 tracking-tight text-white drop-shadow-sm">
            {currentResult.isCurrency && typeof currentResult.mainValue === 'number'
              ? formatCurrency(currentResult.mainValue, currency, numberFormat)
              : currentResult.mainValue}
          </div>
          {typeof currentResult.mainValue === 'number' && currentResult.isCurrency && currentResult.mainValue > 0 && (
            <p className="text-xs text-sky-100 mt-1">
              ({formatShort(currentResult.mainValue)})
            </p>
          )}

          {/* Summary Items */}
          <div className="mt-4 pt-4 border-t border-white/25 grid grid-cols-2 gap-2 text-xs">
            {currentResult.summaryItems.map((item: any, idx: number) => (
              <div key={idx}>
                <span className="text-sky-100 block">{t(item.label)}</span>
                <span className="font-semibold text-white">
                  {item.isCurrency && typeof item.value === 'number'
                    ? formatCurrency(item.value, currency, numberFormat)
                    : item.value}
                </span>
              </div>
            ))}
          </div>

          {/* Action Buttons: Save & PDF */}
          <div className="mt-5 flex items-center gap-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-white/15 hover:bg-white/25 text-white font-medium py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors border border-white/25 active:scale-95 shadow-sm"
            >
              {savedSuccess ? <Check size={16} className="text-emerald-300" /> : <Bookmark size={16} />}
              <span>{savedSuccess ? t('Saved!') : t('Save Result')}</span>
            </button>
            <button
              onClick={handlePDF}
              className="flex-1 bg-white text-sky-700 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all hover:bg-sky-50"
            >
              <FileText size={16} />
              <span>{t('Export PDF')}</span>
            </button>
          </div>
        </div>
      )}

      {/* Donut or Bar Chart (Simple SVG) */}
      {currentResult && currentResult.chartData && currentResult.chartData.length > 0 && currentResult.mainValue > 0 && (
        <div className="bg-theme-card border border-theme p-4 rounded-2xl shadow-sm mb-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-theme-muted mb-3">{t('Breakdown Visual')}</h3>
          <div className="flex items-center justify-center py-2">
            <SimpleSVGBarChart data={currentResult.chartData.map((item: any) => ({ ...item, label: t(item.label) }))} />
          </div>
        </div>
      )}

      {/* Yearly Breakdown Table */}
      {currentResult && currentResult.schedule && currentResult.schedule.length > 0 && (
        <div className="bg-theme-card border border-theme p-4 rounded-2xl shadow-sm">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-theme-muted mb-3">{t('Amortization / Growth Schedule')}</h3>
          <div className="overflow-x-auto max-h-64">
            <table className="w-full text-left text-xs whitespace-nowrap">
              <thead>
                <tr className="border-b border-theme text-theme-muted">
                  {currentResult.scheduleHeaders.map((h: string, i: number) => (
                    <th key={i} className="pb-2 pr-4 font-semibold">{t(h)}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-theme/50 text-theme-main">
                {currentResult.schedule.map((row: any, idx: number) => {
                  const mapped = currentResult.scheduleMapper(row);
                  return (
                    <tr key={idx} className="hover:bg-theme-surface/50">
                      {mapped.map((cell: any, cIdx: number) => (
                        <td key={cIdx} className="py-2 pr-4">
                          {typeof cell === 'number' && cIdx > 0 && calcId !== 'loanCompare'
                            ? formatCurrency(cell, currency, numberFormat)
                            : cell}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/** Helper renderer for inputs per calculator */
function renderInputs(calcId: string, inputs: Record<string, any>, onChange: (key: string, val: any) => void, errors: Record<string, string>, numberFormat: string, t: (value: string) => string) {
  const fieldClass = "w-full bg-theme-surface border border-theme rounded-xl px-3 py-2 text-sm text-theme-main focus:outline-none focus:ring-2 focus:ring-blue-500";

  switch (calcId) {
    case 'emi':
      return (
        <>
          <AmountInputField label={t("Loan Amount")} value={inputs.principal} onChange={(v: string) => onChange('principal', v)} error={errors.principal} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <PercentInputField label={t("Interest Rate (% p.a.)")} value={inputs.annualRate} onChange={(v: string) => onChange('annualRate', v)} error={errors.annualRate} />
          <InputField label={t("Tenure (Years)")} value={inputs.tenureYears} onChange={(v: string) => onChange('tenureYears', v)} error={errors.tenureYears} />
          <AmountInputField label={t("Extra Monthly Payment (Optional)")} value={inputs.extraMonthly} onChange={(v: string) => onChange('extraMonthly', v)} error={errors.extraMonthly} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
        </>
      );
    case 'sip':
      return (
        <>
          <AmountInputField label={t("Monthly Investment")} value={inputs.monthlyInvestment} onChange={(v: string) => onChange('monthlyInvestment', v)} error={errors.monthlyInvestment} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <PercentInputField label={t("Expected Return Rate (% p.a.)")} value={inputs.annualRate} onChange={(v: string) => onChange('annualRate', v)} error={errors.annualRate} />
          <InputField label={t("Tenure (Years)")} value={inputs.tenureYears} onChange={(v: string) => onChange('tenureYears', v)} error={errors.tenureYears} />
          <PercentInputField label={t("Yearly Step-Up % (Optional)")} value={inputs.yearlyStepUpPercent} onChange={(v: string) => onChange('yearlyStepUpPercent', v)} error={errors.yearlyStepUpPercent} />
        </>
      );
    case 'swp':
      return (
        <>
          <AmountInputField label={t("Initial Corpus")} value={inputs.initialCorpus} onChange={(v: string) => onChange('initialCorpus', v)} error={errors.initialCorpus} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <AmountInputField label={t("Monthly Withdrawal")} value={inputs.monthlyWithdrawal} onChange={(v: string) => onChange('monthlyWithdrawal', v)} error={errors.monthlyWithdrawal} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <PercentInputField label={t("Expected Return Rate (% p.a.)")} value={inputs.annualRate} onChange={(v: string) => onChange('annualRate', v)} error={errors.annualRate} />
          <InputField label={t("Tenure (Years)")} value={inputs.tenureYears} onChange={(v: string) => onChange('tenureYears', v)} error={errors.tenureYears} />
          <p className="text-xs text-theme-muted">{t("Estimate assumes the monthly return is applied first, then the withdrawal is taken at month-end.")}</p>
        </>
      );
    case 'lumpsum':
      return (
        <>
          <AmountInputField label={t("Total Investment")} value={inputs.principal} onChange={(v: string) => onChange('principal', v)} error={errors.principal} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <PercentInputField label={t("Expected Return Rate (% p.a.)")} value={inputs.annualRate} onChange={(v: string) => onChange('annualRate', v)} error={errors.annualRate} />
          <InputField label={t("Tenure (Years)")} value={inputs.tenureYears} onChange={(v: string) => onChange('tenureYears', v)} error={errors.tenureYears} />
          <div>
            <label className="block text-xs font-medium text-theme-muted mb-1">{t("Compounding Frequency")}</label>
            <select
              value={inputs.compoundingFrequency}
              onChange={(e) => onChange('compoundingFrequency', e.target.value)}
              className={fieldClass}
            >
              <option value="1">{t("Yearly")}</option>
              <option value="2">{t("Half-Yearly")}</option>
              <option value="4">{t("Quarterly")}</option>
              <option value="12">{t("Monthly")}</option>
              <option value="365">{t("Daily")}</option>
            </select>
          </div>
        </>
      );
    case 'fd':
      return (
        <>
          <AmountInputField label={t("Deposit Amount")} value={inputs.principal} onChange={(v: string) => onChange('principal', v)} error={errors.principal} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <PercentInputField label={t("Interest Rate (% p.a.)")} value={inputs.annualRate} onChange={(v: string) => onChange('annualRate', v)} error={errors.annualRate} />
          <div className="grid grid-cols-3 gap-2">
            <InputField label={t("Years")} value={inputs.years} onChange={(v: string) => onChange('years', v)} error={errors.years} />
            <InputField label={t("Months")} value={inputs.months} onChange={(v: string) => onChange('months', v)} error={errors.months} />
            <InputField label={t("Days")} value={inputs.days} onChange={(v: string) => onChange('days', v)} error={errors.days} />
          </div>
        </>
      );
    case 'rd':
      return (
        <>
          <AmountInputField label={t("Monthly Deposit")} value={inputs.monthlyDeposit} onChange={(v: string) => onChange('monthlyDeposit', v)} error={errors.monthlyDeposit} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <PercentInputField label={t("Interest Rate (% p.a.)")} value={inputs.annualRate} onChange={(v: string) => onChange('annualRate', v)} error={errors.annualRate} />
          <InputField label={t("Tenure (Months)")} value={inputs.tenureMonths} onChange={(v: string) => onChange('tenureMonths', v)} error={errors.tenureMonths} />
        </>
      );
    case 'ppf':
      return (
        <>
          <AmountInputField label={t("Yearly Deposit (₹500–₹1.5L)")} value={inputs.yearlyDeposit} onChange={(v: string) => onChange('yearlyDeposit', v)} error={errors.yearlyDeposit} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <PercentInputField label={t("Interest Rate (% p.a.)")} value={inputs.annualRate} onChange={(v: string) => onChange('annualRate', v)} error={errors.annualRate} />
          <InputField label={t("Tenure (Years)")} value={inputs.tenureYears} onChange={(v: string) => onChange('tenureYears', v)} error={errors.tenureYears} />
          <p className="text-xs text-theme-muted">{t("Estimate assumes the yearly deposit is made by 5 April and the entered interest rate stays unchanged for the full tenure.")}</p>
        </>
      );
    case 'gst':
      return (
        <>
          <AmountInputField label={t("Amount")} value={inputs.amount} onChange={(v: string) => onChange('amount', v)} error={errors.amount} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <div>
            <label className="block text-xs font-medium text-theme-muted mb-1">{t("GST Rate")}</label>
            <div className="flex gap-2 mb-2">
              {[5, 12, 18, 28].map((rt) => (
                <button
                  key={rt}
                  type="button"
                  onClick={() => onChange('gstRate', String(rt))}
                  className={`flex-1 py-1.5 text-xs font-semibold rounded-lg border transition-all ${
                    Number(inputs.gstRate) === rt 
                      ? 'bg-theme-primary text-white border-transparent' 
                      : 'bg-theme-surface border-theme text-theme-main'
                  }`}
                >
                  {rt}%
                </button>
              ))}
            </div>
            <PercentInputField label={t("Custom Rate (%)")} value={inputs.gstRate} onChange={(v: string) => onChange('gstRate', v)} error={errors.gstRate} />
          </div>
          <div>
            <label className="block text-xs font-medium text-theme-muted mb-1">{t("Calculation Mode")}</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onChange('mode', 'add')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                  inputs.mode === 'add' ? 'bg-theme-primary text-white border-transparent' : 'bg-theme-surface border-theme text-theme-main'
                }`}
              >
                {t('Add GST')}
              </button>
              <button
                type="button"
                onClick={() => onChange('mode', 'remove')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                  inputs.mode === 'remove' ? 'bg-theme-primary text-white border-transparent' : 'bg-theme-surface border-theme text-theme-main'
                }`}
              >
                {t('Remove GST')}
              </button>
            </div>
          </div>
        </>
      );
    case 'interest':
      return (
        <>
          <AmountInputField label={t("Principal Amount")} value={inputs.principal} onChange={(v: string) => onChange('principal', v)} error={errors.principal} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <PercentInputField label={t("Interest Rate (% p.a.)")} value={inputs.annualRate} onChange={(v: string) => onChange('annualRate', v)} error={errors.annualRate} />
          <InputField label={t("Tenure (Years)")} value={inputs.tenureYears} onChange={(v: string) => onChange('tenureYears', v)} error={errors.tenureYears} />
          <div>
            <label className="block text-xs font-medium text-theme-muted mb-1">{t("Interest Type")}</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onChange('type', 'compound')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                  inputs.type === 'compound' ? 'bg-theme-primary text-white border-transparent' : 'bg-theme-surface border-theme text-theme-main'
                }`}
              >
                {t('Compound')}
              </button>
              <button
                type="button"
                onClick={() => onChange('type', 'simple')}
                className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-all ${
                  inputs.type === 'simple' ? 'bg-theme-primary text-white border-transparent' : 'bg-theme-surface border-theme text-theme-main'
                }`}
              >
                {t('Simple')}
              </button>
            </div>
          </div>
        </>
      );
    case 'loanAffordability':
      return (
        <>
          <AmountInputField label={t("Monthly Income")} value={inputs.monthlyIncome} onChange={(v: string) => onChange('monthlyIncome', v)} error={errors.monthlyIncome} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <AmountInputField label={t("Monthly Expenses (excluding EMIs)")} value={inputs.monthlyExpenses} onChange={(v: string) => onChange('monthlyExpenses', v)} error={errors.monthlyExpenses} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <AmountInputField label={t("Existing Monthly EMIs")} value={inputs.existingEMI} onChange={(v: string) => onChange('existingEMI', v)} error={errors.existingEMI} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
          <PercentInputField label={t("Expected Loan Interest Rate (% p.a.)")} value={inputs.annualRate} onChange={(v: string) => onChange('annualRate', v)} error={errors.annualRate} />
          <InputField label={t("Loan Tenure (Years)")} value={inputs.tenureYears} onChange={(v: string) => onChange('tenureYears', v)} error={errors.tenureYears} />
          <p className="text-xs text-theme-muted">{t("Estimate uses a 40% income-based EMI ceiling and your remaining monthly cash flow. Actual lender eligibility may differ.")}</p>
        </>
      );
    case 'loanCompare':
      return (
        <>
          <div className="border-b border-theme pb-3">
            <h4 className="font-semibold text-xs text-theme-primary mb-2 uppercase tracking-wide">{t("Loan 1")}</h4>
            <AmountInputField label={t("Principal")} value={inputs.l1Principal} onChange={(v: string) => onChange('l1Principal', v)} error={errors.l1Principal} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
            <PercentInputField label={t("Interest Rate (%)")} value={inputs.l1Rate} onChange={(v: string) => onChange('l1Rate', v)} error={errors.l1Rate} />
            <InputField label={t("Tenure (Years)")} value={inputs.l1Tenure} onChange={(v: string) => onChange('l1Tenure', v)} error={errors.l1Tenure} />
          </div>
          <div className="pt-1">
            <h4 className="font-semibold text-xs text-emerald-600 mb-2 uppercase tracking-wide">{t("Loan 2")}</h4>
            <AmountInputField label={t("Principal")} value={inputs.l2Principal} onChange={(v: string) => onChange('l2Principal', v)} error={errors.l2Principal} numberFormat={numberFormat} placeholder={t("Enter amount...")} />
            <PercentInputField label={t("Interest Rate (%)")} value={inputs.l2Rate} onChange={(v: string) => onChange('l2Rate', v)} error={errors.l2Rate} />
            <InputField label={t("Tenure (Years)")} value={inputs.l2Tenure} onChange={(v: string) => onChange('l2Tenure', v)} error={errors.l2Tenure} />
          </div>
        </>
      );
    default:
      return null;
  }
}

interface InputFieldProps {
  label: string;
  value: any;
  onChange: (v: string) => void;
  error?: string;
  step?: string;
}

function InputField({ label, value, onChange, error, step = 'any' }: InputFieldProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-xs font-medium text-theme-muted">{label}</label>
        {error && (
          <span className="text-[10px] text-red-500 flex items-center gap-1">
            <AlertCircle size={10} /> {error}
          </span>
        )}
      </div>
      <input
        type="number"
        inputMode="decimal"
        step={step}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-theme-surface border border-theme rounded-xl px-3 py-2 text-sm text-theme-main focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

interface AmountInputFieldProps {
  label: string;
  placeholder: string;
  value: any;
  onChange: (v: string) => void;
  error?: string;
  numberFormat: string;
}

/** Amount Input Field with automatic comma formatting as you type */
function AmountInputField({ label, value, onChange, error, numberFormat, placeholder }: AmountInputFieldProps) {
  const [displayValue, setDisplayValue] = useState('');

  useEffect(() => {
    if (value === '' || value === null || value === undefined) {
      setDisplayValue('');
    } else {
      const num = Number(String(value).replace(/,/g, ''));
      if (!isNaN(num) && num > 0) {
        setDisplayValue(formatNumber(num, numberFormat));
      } else {
        setDisplayValue(String(value));
      }
    }
  }, [value, numberFormat]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/,/g, '');
    if (raw === '' || !isNaN(Number(raw))) {
      onChange(raw);
      if (raw === '') {
        setDisplayValue('');
      } else {
        const num = Number(raw);
        setDisplayValue(formatNumber(num, numberFormat));
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-xs font-medium text-theme-muted">{label}</label>
        {error && (
          <span className="text-[10px] text-red-500 flex items-center gap-1">
            <AlertCircle size={10} /> {error}
          </span>
        )}
      </div>
      <input
        type="text"
        inputMode="decimal"
        value={displayValue}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full bg-theme-surface border border-theme rounded-xl px-3 py-2 text-sm text-theme-main focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}

interface PercentInputFieldProps {
  label: string;
  value: any;
  onChange: (v: string) => void;
  error?: string;
}

/** Percentage Input Field with automatic % symbol suffix */
function PercentInputField({ label, value, onChange, error }: PercentInputFieldProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-xs font-medium text-theme-muted">{label}</label>
        {error && (
          <span className="text-[10px] text-red-500 flex items-center gap-1">
            <AlertCircle size={10} /> {error}
          </span>
        )}
      </div>
      <div className="relative">
        <input
          type="number"
          inputMode="decimal"
          step="0.1"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="0"
          className="w-full bg-theme-surface border border-theme rounded-xl pl-3 pr-8 py-2 text-sm text-theme-main focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-theme-muted pointer-events-none">
          %
        </span>
      </div>
    </div>
  );
}

interface ChartItem {
  label: string;
  value: number;
  color: string;
}

/** Simple SVG bar chart for breakdown */
function SimpleSVGBarChart({ data }: { data: ChartItem[] }) {
  const total = data.reduce((acc: number, item: ChartItem) => acc + item.value, 0);
  if (total <= 0) return null;

  return (
    <div className="w-full space-y-3">
      {/* Horizontal proportion bar */}
      <div className="w-full h-4 bg-theme-surface rounded-full overflow-hidden flex border border-theme">
        {data.map((item, idx) => {
          const pct = Math.max(2, (item.value / total) * 100);
          return (
            <div
              key={idx}
              style={{ width: `${pct}%`, backgroundColor: item.color }}
              className="h-full transition-all duration-500"
              title={`${item.label}: ${item.value}`}
            />
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
        {data.map((item, idx) => {
          const pct = ((item.value / total) * 100).toFixed(1);
          return (
            <div key={idx} className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
              <span className="text-theme-muted">{item.label}:</span>
              <span className="font-semibold text-theme-main">{pct}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
