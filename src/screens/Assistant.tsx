import React, { useState } from 'react';
import { Bot, Send, Sparkles, Calculator, MessageCircle, X } from 'lucide-react';

type Message = { role: 'assistant' | 'user'; text: string };

interface AssistantProps {
  onOpenCalculator: (id: string) => void;
}

const suggestions = [
  'What is EMI?',
  'Explain SIP and FD',
  'How do I use the PPF calculator?',
  'Which calculators are available?',
];

function getReply(question: string): string {
  const q = question.toLowerCase();
  const arithmetic = q.match(/^\s*(-?\d+(?:\.\d+)?)\s*([+*/x-])\s*(-?\d+(?:\.\d+)?)\s*=?\s*$/i);
  if (arithmetic) {
    const left = Number(arithmetic[1]);
    const right = Number(arithmetic[3]);
    const operator = arithmetic[2];
    if (operator === '/' && right === 0) return 'Division by zero is not allowed.';
    const result = operator === '+' ? left + right : operator === '-' ? left - right : operator === '*' || operator.toLowerCase() === 'x' ? left * right : left / right;
    return `Result: ${result.toLocaleString(undefined, { maximumFractionDigits: 8 })}`;
  }

  if (/\b(hi|hello|hey|namaste)\b/.test(q)) {
    return 'Hello! I am RIDER Assistant. I can explain the app and its calculators without an internet connection. What would you like to know?';
  }
  if (q.includes('emi')) {
    return 'EMI means Equated Monthly Instalment: the fixed monthly payment toward a loan. In CalcFin WRA, open EMI Calculator and enter the loan amount, annual interest rate and tenure. The result estimates your monthly EMI, total interest and total payment.';
  }
  if (q.includes('sip')) {
    return 'SIP means Systematic Investment Plan. It lets you invest a fixed amount regularly, often monthly. Open SIP Calculator and enter your monthly investment, expected annual return and tenure. The result is an estimate, not a guaranteed return.';
  }
  if (q.includes('fd') || q.includes('fixed deposit')) {
    return 'FD means Fixed Deposit. You deposit a lump sum for a chosen period and earn interest. Open FD Calculator and enter the deposit amount, interest rate and tenure. Actual bank terms and rates may differ.';
  }
  if (q.includes('ppf')) {
    return 'PPF means Public Provident Fund, a long-term government-backed savings scheme in India. Open PPF Calculator and enter the yearly deposit, interest rate and tenure. The calculator uses the rate you enter; rates and rules can change, so verify current official details.';
  }
  if (q.includes('gst')) {
    return 'The GST Calculator can add GST to an amount or extract GST from a GST-inclusive amount. Open GST Calculator, enter the amount and choose the rate and calculation mode.';
  }
  if (q.includes('swp')) {
    return 'SWP means Systematic Withdrawal Plan. It estimates regular withdrawals from an investment corpus. Use the SWP Calculator and enter the starting corpus, monthly withdrawal, expected return and tenure.';
  }
  if (q.includes('rd') || q.includes('recurring deposit')) {
    return 'RD means Recurring Deposit. You deposit a fixed amount regularly, usually every month. Use the RD Calculator with monthly deposit, annual interest rate and tenure.';
  }
  if (q.includes('loan compare') || q.includes('compare loan')) {
    return 'Loan Compare lets you enter the principal, rate and tenure for two loans and compare their estimated EMI and interest costs.';
  }
  if (q.includes('calculator') || q.includes('available') || q.includes('features')) {
    return 'CalcFin WRA includes EMI, SIP, SWP, Lumpsum, FD, RD, PPF, GST, Interest and Loan Compare calculators. Choose a calculator from Home or use the buttons below.';
  }
  if (q.includes('how') && (q.includes('use') || q.includes('start'))) {
    return 'Go to Home, choose the calculator you need, enter the requested values and review the estimate. You can save a result or export it as a PDF where those options are available.';
  }
  if (q.includes('help') || q.includes('what can you do')) {
    return 'I can explain EMI, SIP, FD, PPF, RD, SWP, GST and other calculators, and guide you around CalcFin WRA. This version works offline with built-in answers, so it cannot answer every open-ended question.';
  }
  return 'I may not have a built-in answer for that yet. Try asking about EMI, SIP, FD, PPF, RD, SWP, GST, Loan Compare, or how to use CalcFin WRA. I work offline and do not send your message to an AI API.';
}

export function Assistant({ onOpenCalculator }: AssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: 'Hello! I am RIDER Assistant. Ask me about financial calculators or how to use CalcFin WRA.' },
  ]);
  const [draft, setDraft] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const openCalculator = (id: string) => {\n    setIsOpen(false);\n    onOpenCalculator(id);\n  };\n\n  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((current) => [
      ...current,
      { role: 'user', text: trimmed },
      { role: 'assistant', text: getReply(trimmed) },
    ]);
    setDraft('');
  };

  return (
    <div className="absolute bottom-20 right-4 z-[60] flex flex-col items-end">
      {isOpen && (
      <section className="mb-3 w-[min(340px,calc(100vw-2rem))] h-[min(68vh,560px)] flex flex-col p-3 rounded-2xl border border-theme bg-theme-background shadow-2xl">
      <header className="flex items-center justify-between gap-3 mb-3 shrink-0">
        <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-2xl bg-sky-100 dark:bg-sky-900/40 text-sky-600 flex items-center justify-center">
          <Bot size={24} />
        </div>
        <div>
          <h2 className="font-bold text-lg text-theme-main">RIDER Assistant</h2>
          <p className="text-xs text-theme-muted flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Offline assistant · No API</p>
        </div>
        </div>
        <button type="button" onClick={() => setIsOpen(false)} aria-label="Close RIDER Assistant" className="w-8 h-8 rounded-full flex items-center justify-center text-theme-muted hover:bg-theme-card"><X size={18} /></button>
      </header>

      <div className="bg-theme-card border border-theme rounded-2xl p-3 mb-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-theme-primary mb-2"><Sparkles size={14} /> Try asking</div>
        <div className="flex flex-wrap gap-2">
          {suggestions.map((item) => (
            <button key={item} onClick={() => sendMessage(item)} className="text-xs px-3 py-2 rounded-full border border-theme bg-theme-surface text-theme-main hover:border-sky-400">
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-h-0 space-y-3 overflow-y-auto mb-3" aria-live="polite">
        {messages.map((message, index) => (
          <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[88%] rounded-2xl px-3 py-2.5 text-sm whitespace-pre-wrap ${message.role === 'user' ? 'bg-sky-600 text-white rounded-br-md' : 'bg-theme-card border border-theme text-theme-main rounded-bl-md'}`}>
              {message.text}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <button onClick={() => openCalculator('emi')} className="flex items-center justify-center gap-2 rounded-xl border border-theme bg-theme-card py-2.5 text-xs font-semibold text-theme-main"><Calculator size={15} /> Open EMI</button>
        <button onClick={() => openCalculator('sip')} className="flex items-center justify-center gap-2 rounded-xl border border-theme bg-theme-card py-2.5 text-xs font-semibold text-theme-main"><MessageCircle size={15} /> Open SIP</button>
      </div>

      <form onSubmit={(event) => { event.preventDefault(); sendMessage(draft); }} className="flex items-center gap-2 bg-theme-card border border-theme rounded-2xl p-2">
        <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask RIDER Assistant..." aria-label="Message RIDER Assistant" className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-theme-main outline-none" />
        <button type="submit" aria-label="Send message" disabled={!draft.trim()} className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center disabled:opacity-40"><Send size={17} /></button>
      </form>
      <p className="text-[10px] text-theme-muted text-center mt-2 shrink-0">Built-in answers only. Not live financial data or personal financial advice.</p>
      </section>
      )}
      <button type="button" onClick={() => setIsOpen((open) => !open)} aria-label={isOpen ? 'Close RIDER Assistant' : 'Open RIDER Assistant'} className="w-14 h-14 rounded-full bg-sky-600 text-white shadow-xl flex items-center justify-center border-2 border-white/80">
        {isOpen ? <X size={24} /> : <Bot size={26} />}
      </button>
    </div>
  );
}
