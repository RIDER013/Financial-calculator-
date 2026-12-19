import React, { useEffect, useRef, useState } from 'react';
import { Bot, Send, Calculator, MessageCircle, X, Trash2 } from 'lucide-react';
import { translate, AppLanguage } from '../i18n';

type Message = { role: 'assistant' | 'user'; text: string };
type DragState = { startY: number; startHeight: number };

interface AssistantProps {
  onOpenCalculator: (id: string) => void;
  language: AppLanguage;
}

const suggestions = [
  'What is EMI?',
  'Explain SIP and FD',
  'How do I use the PPF calculator?',
  'Which calculators are available?',
];

export function getReply(question: string): string {
  const q = question.toLowerCase().trim();
  const hasWord = (text: string, word: string) => new RegExp('\\b' + word + '\\b').test(text);
  const arithmetic = q.match(/^\s*(-?\d+(?:\.\d+)?)\s*([+*/x-])\s*(-?\d+(?:\.\d+)?)\s*=?\s*$/i);
  if (arithmetic) {
    const left = Number(arithmetic[1]);
    const right = Number(arithmetic[3]);
    const operator = arithmetic[2];
    if (operator === '/' && right === 0) return 'Division by zero is not allowed.';
    const result = operator === '+' ? left + right : operator === '-' ? left - right : operator === '*' || operator.toLowerCase() === 'x' ? left * right : left / right;
    return `Result: ${result.toLocaleString(undefined, { maximumFractionDigits: 8 })}`;
  }
  if (/\b(hi|hello|hey|namaste)\b/.test(q)) return 'Hello! I am Assistant. Ask me about financial calculators or how to use Finora Calc.';
  if (hasWord(q, 'emi')) return 'EMI means Equated Monthly Instalment: the fixed monthly payment toward a loan. Open EMI Calculator and enter the loan amount, annual interest rate and tenure. The result estimates your monthly EMI, total interest and total payment.';
  if (hasWord(q, 'sip')) return 'SIP means Systematic Investment Plan. It lets you invest a fixed amount regularly, often monthly. Open SIP Calculator and enter your monthly investment, expected annual return and tenure. The result is an estimate, not a guaranteed return.';
  if (hasWord(q, 'fd') || q.includes('fixed deposit')) return 'FD means Fixed Deposit. You deposit a lump sum for a chosen period and earn interest. Open FD Calculator and enter the deposit amount, interest rate and tenure. Actual bank terms and rates may differ.';
  if (hasWord(q, 'ppf')) return 'PPF means Public Provident Fund, a long-term government-backed savings scheme in India. Open PPF Calculator and enter the yearly deposit, interest rate and tenure. Verify current official rates and rules.';
  if (hasWord(q, 'gst')) return 'The GST Calculator can add GST to an amount or extract GST from a GST-inclusive amount. Open GST Calculator, enter the amount and choose the rate and calculation mode.';
  if (hasWord(q, 'swp')) return 'SWP means Systematic Withdrawal Plan. It estimates regular withdrawals from an investment corpus. Use the SWP Calculator and enter the starting corpus, monthly withdrawal, expected return and tenure.';
  if (hasWord(q, 'rd') || q.includes('recurring deposit')) return 'RD means Recurring Deposit. You deposit a fixed amount regularly, usually every month. Use the RD Calculator with monthly deposit, annual interest rate and tenure.';
  if (q.includes('loan compare') || q.includes('compare loan')) return 'Loan Compare lets you enter the principal, rate and tenure for two loans and compare their estimated EMI and interest costs.';
  if (q.includes('affordab') || q.includes('how much loan') || q.includes('eligib')) return 'The Loan Affordability calculator estimates a cautious EMI using your monthly income, expenses and existing EMIs. It applies a 40% income limit and also checks your real monthly surplus. Open the Loan Affordability calculator to estimate a manageable EMI and approximate loan amount.';
  if (q.includes('calculator') || q.includes('available') || q.includes('features')) return 'Finora Calc includes 11 calculators: EMI, SIP, SWP, Lumpsum, FD, RD, PPF, GST, Interest, Loan Affordability and Loan Compare.';
  if (q.includes('how') && (q.includes('use') || q.includes('start'))) return 'Go to Home, choose the calculator you need, enter the requested values and review the estimate. You can save a result or export it as a PDF where those options are available.';
  if (q.includes('help') || q.includes('what can you do')) return 'I can explain EMI, SIP, FD, PPF, RD, SWP, GST and other calculators, solve basic arithmetic, and guide you around Finora Calc. I work offline with built-in answers, so I cannot answer every open-ended question.';
  return 'I do not have a built-in answer for that yet. Try asking about EMI, SIP, FD, PPF, RD, SWP, GST, Loan Affordability, Loan Compare, or how to use Finora Calc. I work offline and do not send your message to an AI API.';
}


function localizeAssistantReply(reply: string, language: AppLanguage): string {
  if (language === 'en') return reply;
  if (reply.startsWith('Result: ')) return (language === 'mr' ? 'निकाल: ' : 'परिणाम: ') + reply.slice(8);
  const hi: Record<string, string> = {
    'Division by zero is not allowed.':'शून्य से भाग देना मान्य नहीं है.',
    'Hello! I am Assistant. Ask me about financial calculators or how to use Finora Calc.':'नमस्ते! मैं सहायक हूँ। मुझसे वित्तीय कैलकुलेटर या Finora Calc के उपयोग के बारे में पूछें।',
    'EMI means Equated Monthly Instalment: the fixed monthly payment toward a loan. Open EMI Calculator and enter the loan amount, annual interest rate and tenure. The result estimates your monthly EMI, total interest and total payment.':'EMI का अर्थ समान मासिक किस्त है। EMI कैलकुलेटर में ऋण राशि, वार्षिक ब्याज दर और अवधि दर्ज करें। परिणाम में अनुमानित मासिक EMI, कुल ब्याज और कुल भुगतान दिखेगा।',
    'SIP means Systematic Investment Plan. It lets you invest a fixed amount regularly, often monthly. Open SIP Calculator and enter your monthly investment, expected annual return and tenure. The result is an estimate, not a guaranteed return.':'SIP का अर्थ व्यवस्थित निवेश योजना है। SIP कैलकुलेटर में मासिक निवेश, अपेक्षित वार्षिक रिटर्न और अवधि दर्ज करें। परिणाम केवल अनुमान है, गारंटीकृत रिटर्न नहीं।',
    'FD means Fixed Deposit. You deposit a lump sum for a chosen period and earn interest. Open FD Calculator and enter the deposit amount, interest rate and tenure. Actual bank terms and rates may differ.':'FD का अर्थ सावधि जमा है। FD कैलकुलेटर में जमा राशि, ब्याज दर और अवधि दर्ज करें। बैंक की वास्तविक शर्तें और दरें अलग हो सकती हैं।',
    'PPF means Public Provident Fund, a long-term government-backed savings scheme in India. Open PPF Calculator and enter the yearly deposit, interest rate and tenure. Verify current official rates and rules.':'PPF भारत की सरकार समर्थित दीर्घकालिक बचत योजना है। PPF कैलकुलेटर में वार्षिक जमा, ब्याज दर और अवधि दर्ज करें। मौजूदा आधिकारिक दरों और नियमों की पुष्टि करें।',
    'The GST Calculator can add GST to an amount or extract GST from a GST-inclusive amount. Open GST Calculator, enter the amount and choose the rate and calculation mode.':'GST कैलकुलेटर राशि में GST जोड़ सकता है या GST सहित राशि से GST अलग कर सकता है। राशि दर्ज करें और दर तथा गणना मोड चुनें।',
    'SWP means Systematic Withdrawal Plan. It estimates regular withdrawals from an investment corpus. Use the SWP Calculator and enter the starting corpus, monthly withdrawal, expected return and tenure.':'SWP नियमित निवेश निकासी का अनुमान देता है। शुरुआती निधि, मासिक निकासी, अपेक्षित रिटर्न और अवधि दर्ज करें।',
    'RD means Recurring Deposit. You deposit a fixed amount regularly, usually every month. Use the RD Calculator with monthly deposit, annual interest rate and tenure.':'RD का अर्थ आवर्ती जमा है। मासिक जमा, वार्षिक ब्याज दर और अवधि दर्ज करें।',
    'Loan Compare lets you enter the principal, rate and tenure for two loans and compare their estimated EMI and interest costs.':'Loan Compare में दो ऋणों की मूल राशि, दर और अवधि दर्ज करके अनुमानित EMI तथा ब्याज लागत की तुलना कर सकते हैं।',
    'Finora Calc includes 11 calculators: EMI, SIP, SWP, Lumpsum, FD, RD, PPF, GST, Interest, Loan Affordability and Loan Compare.':'Finora Calc में 11 कैलकुलेटर हैं: EMI, SIP, SWP, Lumpsum, FD, RD, PPF, GST, Interest, Loan Affordability और Loan Compare।',
    'I do not have a built-in answer for that yet. Try asking about EMI, SIP, FD, PPF, RD, SWP, GST, Loan Affordability, Loan Compare, or how to use Finora Calc. I work offline and do not send your message to an AI API.':'मेरे पास अभी इसका तैयार उत्तर नहीं है। EMI, SIP, FD, PPF, RD, SWP, GST या Finora Calc के उपयोग के बारे में पूछें। मैं ऑफ़लाइन काम करता हूँ और आपका संदेश किसी AI API को नहीं भेजता।',
    "The Loan Affordability calculator estimates a cautious EMI using your monthly income, expenses and existing EMIs. It applies a 40% income limit and also checks your real monthly surplus. Open the Loan Affordability calculator to estimate a manageable EMI and approximate loan amount.": "Loan Affordability कैलकुलेटर आपकी मासिक आय, खर्च और मौजूदा EMI के आधार पर सावधानीपूर्ण EMI का अनुमान देता है। यह आय की 40% सीमा और आपकी मासिक बचत भी जाँचता है।",
    "Go to Home, choose the calculator you need, enter the requested values and review the estimate. You can save a result or export it as a PDF where those options are available.": "होम पर जाएँ, आवश्यक कैलकुलेटर चुनें, जानकारी दर्ज करें और अनुमान देखें। उपलब्ध होने पर परिणाम सहेजें या PDF निर्यात करें।",
    "I can explain EMI, SIP, FD, PPF, RD, SWP, GST and other calculators, solve basic arithmetic, and guide you around Finora Calc. I work offline with built-in answers, so I cannot answer every open-ended question.": "मैं EMI, SIP, FD, PPF, RD, SWP, GST और अन्य कैलकुलेटर समझा सकता हूँ, साधारण गणना कर सकता हूँ और Finora Calc का उपयोग बता सकता हूँ। मैं ऑफ़लाइन काम करता हूँ, इसलिए हर प्रश्न का उत्तर नहीं दे सकता।",
  };
  const mr: Record<string, string> = {
    'Division by zero is not allowed.':'शून्याने भागाकार करता येत नाही.',
    'Hello! I am Assistant. Ask me about financial calculators or how to use Finora Calc.':'नमस्कार! मी सहाय्यक आहे. आर्थिक कॅल्क्युलेटर किंवा Finora Calc कसे वापरायचे याबद्दल मला विचारा.',
    'EMI means Equated Monthly Instalment: the fixed monthly payment toward a loan. Open EMI Calculator and enter the loan amount, annual interest rate and tenure. The result estimates your monthly EMI, total interest and total payment.':'EMI म्हणजे कर्जासाठी दरमहा भरायचा ठराविक हप्ता. EMI Calculator मध्ये कर्जाची रक्कम, वार्षिक व्याजदर आणि कालावधी भरा. निकालात अंदाजे मासिक EMI, एकूण व्याज आणि एकूण भरणा दिसतो.',
    'SIP means Systematic Investment Plan. It lets you invest a fixed amount regularly, often monthly. Open SIP Calculator and enter your monthly investment, expected annual return and tenure. The result is an estimate, not a guaranteed return.':'SIP म्हणजे Systematic Investment Plan. SIP Calculator मध्ये मासिक गुंतवणूक, अपेक्षित वार्षिक परतावा आणि कालावधी भरा. हा अंदाज आहे, हमखास परतावा नाही.',
    'FD means Fixed Deposit. You deposit a lump sum for a chosen period and earn interest. Open FD Calculator and enter the deposit amount, interest rate and tenure. Actual bank terms and rates may differ.':'FD म्हणजे मुदत ठेव. FD Calculator मध्ये ठेव रक्कम, व्याजदर आणि कालावधी भरा. बँकेच्या प्रत्यक्ष अटी व दर वेगळे असू शकतात.',
    'PPF means Public Provident Fund, a long-term government-backed savings scheme in India. Open PPF Calculator and enter the yearly deposit, interest rate and tenure. Verify current official rates and rules.':'PPF ही भारतातील सरकार-समर्थित दीर्घकालीन बचत योजना आहे. PPF Calculator मध्ये वार्षिक ठेव, व्याजदर आणि कालावधी भरा. सध्याचे अधिकृत दर आणि नियम तपासा.',
    'The GST Calculator can add GST to an amount or extract GST from a GST-inclusive amount. Open GST Calculator, enter the amount and choose the rate and calculation mode.':'GST Calculator रकमेत GST जोडू शकतो किंवा GST समाविष्ट रकमेतून GST वेगळा करू शकतो. रक्कम भरा आणि दर व गणना पद्धत निवडा.',
    'SWP means Systematic Withdrawal Plan. It estimates regular withdrawals from an investment corpus. Use the SWP Calculator and enter the starting corpus, monthly withdrawal, expected return and tenure.':'SWP मध्ये गुंतवणुकीतून नियमित पैसे काढण्याचा अंदाज मिळतो. सुरुवातीचा निधी, मासिक पैसे काढणे, अपेक्षित परतावा आणि कालावधी भरा.',
    'RD means Recurring Deposit. You deposit a fixed amount regularly, usually every month. Use the RD Calculator with monthly deposit, annual interest rate and tenure.':'RD म्हणजे आवर्ती ठेव. मासिक ठेव, वार्षिक व्याजदर आणि कालावधी भरा.',
    'Loan Compare lets you enter the principal, rate and tenure for two loans and compare their estimated EMI and interest costs.':'Loan Compare मध्ये दोन कर्जांची मूळ रक्कम, व्याजदर आणि कालावधी भरून अंदाजे EMI व व्याज खर्चाची तुलना करता येते.',
    'Finora Calc includes 11 calculators: EMI, SIP, SWP, Lumpsum, FD, RD, PPF, GST, Interest, Loan Affordability and Loan Compare.':'Finora Calc मध्ये 11 कॅल्क्युलेटर आहेत: EMI, SIP, SWP, Lumpsum, FD, RD, PPF, GST, Interest, Loan Affordability आणि Loan Compare.',
    'I do not have a built-in answer for that yet. Try asking about EMI, SIP, FD, PPF, RD, SWP, GST, Loan Affordability, Loan Compare, or how to use Finora Calc. I work offline and do not send your message to an AI API.':'याचे तयार उत्तर सध्या माझ्याकडे नाही. EMI, SIP, FD, PPF, RD, SWP, GST किंवा Finora Calc कसे वापरायचे याबद्दल विचारा. मी ऑफलाइन काम करतो आणि तुमचा संदेश AI API कडे पाठवत नाही.',
    "The Loan Affordability calculator estimates a cautious EMI using your monthly income, expenses and existing EMIs. It applies a 40% income limit and also checks your real monthly surplus. Open the Loan Affordability calculator to estimate a manageable EMI and approximate loan amount.": "Loan Affordability Calculator तुमचे मासिक उत्पन्न, खर्च आणि सध्याचे EMI पाहून सावध EMI अंदाज देतो. तो उत्पन्नाची 40% मर्यादा आणि उरलेली मासिक शिल्लकही तपासतो.",
    "Go to Home, choose the calculator you need, enter the requested values and review the estimate. You can save a result or export it as a PDF where those options are available.": "Home वर जा, हवा तो कॅल्क्युलेटर निवडा, विचारलेली माहिती भरा आणि अंदाज पाहा. उपलब्ध असल्यास निकाल जतन करा किंवा PDF एक्सपोर्ट करा.",
    "I can explain EMI, SIP, FD, PPF, RD, SWP, GST and other calculators, solve basic arithmetic, and guide you around Finora Calc. I work offline with built-in answers, so I cannot answer every open-ended question.": "मी EMI, SIP, FD, PPF, RD, SWP, GST आणि इतर कॅल्क्युलेटर समजावू शकतो, सोपी गणिते सोडवू शकतो आणि Finora Calc वापरण्यास मदत करू शकतो. मी ऑफलाइन काम करतो, त्यामुळे प्रत्येक प्रश्नाचे उत्तर देता येत नाही.",
  };
  return (language === 'mr' ? mr : hi)[reply] || reply;
}

export function Assistant({ onOpenCalculator, language }: AssistantProps) {
  const t = (value: string) => translate(value, language);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const [sheetHeight, setSheetHeight] = useState(46);
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<DragState | null>(null);
  const sheetRef = useRef<HTMLElement | null>(null);
  const dragRafRef = useRef<number | null>(null);
  const pendingHeightRef = useRef(46);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const closeAssistant = () => {
    if (dragRafRef.current !== null) {
      window.cancelAnimationFrame(dragRafRef.current);
      dragRafRef.current = null;
    }
    dragRef.current = null;
    setIsDragging(false);
    setIsOpen(false);
    setSheetHeight(46);
  };

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((current) => [...current, { role: 'user', text: trimmed }, { role: 'assistant', text: localizeAssistantReply(getReply(trimmed), language) }]);
    setDraft('');
  };

  const openCalculator = (id: string) => {
    setIsOpen(false);
    onOpenCalculator(id);
  };

  const clearChat = () => {
    setMessages([]);
    setDraft('');
    setConfirmClear(false);
  };

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 && event.pointerType === 'mouse') return;
    dragRef.current = { startY: event.clientY, startHeight: sheetHeight };
    pendingHeightRef.current = sheetHeight;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };

  const moveDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const deltaVh = ((dragRef.current.startY - event.clientY) / window.innerHeight) * 100;
    pendingHeightRef.current = Math.max(26, Math.min(82, dragRef.current.startHeight + deltaVh));
    if (dragRafRef.current === null) {
      dragRafRef.current = window.requestAnimationFrame(() => {
        if (sheetRef.current && dragRef.current) {
          sheetRef.current.style.height = `${pendingHeightRef.current}dvh`;
        }
        dragRafRef.current = null;
      });
    }
    event.preventDefault();
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const deltaVh = ((dragRef.current.startY - event.clientY) / window.innerHeight) * 100;
    const nextHeight = Math.max(26, Math.min(82, dragRef.current.startHeight + deltaVh));
    if (dragRafRef.current !== null) {
      window.cancelAnimationFrame(dragRafRef.current);
      dragRafRef.current = null;
    }
    dragRef.current = null;
    setIsDragging(false);
    if (nextHeight < 31) {
      closeAssistant();
    } else {
      setSheetHeight(nextHeight >= 62 ? 82 : 46);
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  return (
    <>
      {isOpen && (
        <>
          <button
            type="button"
            aria-label={t("Close Assistant")}
            className="fixed inset-0 z-[59] cursor-default bg-black/10"
            onClick={closeAssistant}
          />
          <section
            ref={sheetRef}
            className={`fixed inset-x-0 bottom-0 z-[60] mx-auto flex w-full max-w-md flex-col overflow-hidden rounded-t-[2rem] border border-sky-400/30 bg-gradient-to-b from-[#10243d] to-[#081426] shadow-[0_-18px_55px_rgba(2,132,199,.22)] ${isDragging ? 'transition-none' : 'transition-[height] duration-200 ease-out'}`}
            style={{ height: `${sheetHeight}dvh`, maxHeight: '82dvh' }}
            role="dialog"
            aria-modal="true"
            aria-label={t("Assistant chat")}
          >
          <div
            className="flex shrink-0 cursor-grab touch-none select-none justify-center bg-gradient-to-r from-sky-500 to-blue-600 py-3 active:cursor-grabbing"
            role="separator"
            aria-label={t("Drag to expand or collapse assistant")}
            onPointerDown={startDrag}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            style={{ touchAction: 'none' }}
          >
            <span className="h-1.5 w-12 rounded-full bg-white/70" />
          </div>
          <header className="flex shrink-0 items-center justify-between bg-gradient-to-r from-sky-500 to-blue-600 px-3 pb-3 text-white shadow-lg">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white"><Bot size={23} /></div>
              <div><h2 className="text-sm font-bold">{t('Assistant')}</h2><p className="text-[10px] opacity-80">{t('Offline assistant · No API')}</p></div>
            </div>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => setConfirmClear(true)} disabled={messages.length === 0 && !draft.trim()} aria-label={t("Clear chat")} title={t("Clear chat")} className="rounded-full p-2 hover:bg-white/15 disabled:opacity-40"><Trash2 size={17} /></button>
              <button type="button" onClick={closeAssistant} aria-label={t("Close Assistant")} className="rounded-full p-1 hover:bg-white/15"><X size={20} /></button>
            </div>
          </header>

          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#091629] p-3" aria-live="polite">
            <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white/10 p-3 text-xs leading-relaxed text-slate-100">
              {localizeAssistantReply('Hello! I am Assistant. Ask me about financial calculators or how to use Finora Calc.', language)}
            </div>
            {messages.map((message, index) => (
              <div key={index} className={message.role === 'user' ? 'ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-sky-600 p-3 text-xs leading-relaxed text-white' : 'max-w-[90%] rounded-2xl rounded-tl-sm bg-white/10 p-3 text-xs leading-relaxed text-slate-100'}>
                {message.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
            {messages.length === 0 && (
              <div className="space-y-2 pt-1">
                <p className="text-[10px] font-semibold tracking-wide text-slate-400">{t('SUGGESTED QUESTIONS')}</p>
                {suggestions.map((item) => (
                  <button key={item} type="button" onClick={() => sendMessage(item)} className="block w-full rounded-xl border border-sky-300/20 bg-white/5 px-3 py-2 text-left text-[11px] text-slate-100 hover:border-sky-400">{t(item)}</button>
                ))}
              </div>
            )}
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-sky-400/20 bg-[#0c1b30] p-3 pb-1">
            <button type="button" onClick={() => openCalculator('emi')} className="flex items-center justify-center gap-2 rounded-xl border border-sky-300/20 bg-white/5 py-2.5 text-xs font-semibold text-white"><Calculator size={15} /> {t("Open EMI")}</button>
            <button type="button" onClick={() => openCalculator('sip')} className="flex items-center justify-center gap-2 rounded-xl border border-sky-300/20 bg-white/5 py-2.5 text-xs font-semibold text-white"><MessageCircle size={15} /> {t("Open SIP")}</button>
          </div>

          <form onSubmit={(event) => { event.preventDefault(); sendMessage(draft); }} className="flex shrink-0 items-center gap-2 border-t border-sky-400/20 bg-[#0c1b30] p-3">
            <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder={t("Ask Assistant...")} aria-label={t("Message Assistant")} className="min-w-0 flex-1 rounded-xl border border-sky-300/20 bg-white/10 px-3 py-3 text-sm text-white outline-none placeholder:text-slate-400 focus:border-sky-400" />
            <button type="submit" aria-label={t("Send message")} disabled={!draft.trim()} className="rounded-xl bg-sky-600 p-3 text-white disabled:opacity-40"><Send size={17} /></button>
          </form>
          <p className="shrink-0 bg-[#0c1b30] px-3 pb-2 text-center text-[9px] text-slate-400">{t('Local smart engine · Built-in app knowledge')}</p>

          {confirmClear && (
            <div className="absolute inset-0 z-20 flex items-end rounded-t-[2rem] bg-black/55 p-3" role="presentation">
              <div className="w-full rounded-2xl border border-slate-500/40 bg-[#10243d] p-4 shadow-xl" role="dialog" aria-modal="true" aria-labelledby="clear-chat-title">
                <h2 id="clear-chat-title" className="text-sm font-bold text-white">{t('Clear chat history?')}</h2>
                <p className="mt-2 text-xs text-slate-300">{t('Your calculator history and settings will stay safe.')}</p>
                <div className="mt-4 flex justify-end gap-2">
                  <button type="button" onClick={() => setConfirmClear(false)} className="rounded-xl border border-slate-500 px-4 py-2 text-xs font-semibold text-slate-200">{t('Cancel')}</button>
                  <button type="button" onClick={clearChat} className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white">{t('Clear chat')}</button>
                </div>
              </div>
            </div>
          )}
          </section>
        </>
      )}
      {!isOpen && (
        <button type="button" onClick={() => { setSheetHeight(46); setIsOpen(true); }} aria-label={t("Open Assistant")} className="fixed bottom-20 right-4 z-[60] flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-200/30 bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-lg shadow-sky-500/30 transition hover:scale-105 active:scale-95">
          <Bot size={26} />
        </button>
      )}
    </>
  );
}
