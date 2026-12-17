/**
 * Home screen with 2-column grid of calculator tiles and sleek AMOLED dark styling.
 */
import React from 'react';
import { CALCULATORS } from '../calculatorsConfig';
import { CONFIG } from '../config';

const imageIconMap: Record<string, string> = {
  emi: '/src/assets/images/emi_calculator_icon_1797480733122.jpg',
  sip: '/src/assets/images/sip_calculator_icon_1797480734536.jpg',
  swp: '/src/assets/images/swp_calculator_icon_1797480857430.jpg',
  lumpsum: '/src/assets/images/lumpsum_calculator_icon_1797480854164.jpg',
  fd: '/src/assets/images/fd_calculator_icon_1797480854555.jpg',
  rd: '/src/assets/images/rd_calculator_icon_1797480852238.jpg',
  ppf: '/src/assets/images/ppf_calculator_icon_1797480850805.jpg',
  gst: '/src/assets/images/tax_calculator_icon_1797480733504.jpg',
  interest: '/src/assets/images/interest_calculator_icon_1797480855236.jpg',
  loanCompare: '/src/assets/images/loan_compare_icon_1797480853280.jpg',
};

interface HomeProps {
  onSelectCalculator: (id: string, inputs?: any) => void;
}

export function Home({ onSelectCalculator }: HomeProps) {
  const calculatorsList = Object.values(CALCULATORS);

  return (
    <div className="pb-24 px-4 pt-4 max-w-md mx-auto">
      {/* App Header Banner */}
      <div className="mb-6 bg-gradient-to-r from-sky-600 to-emerald-600 text-white p-5 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
        <h1 className="text-2xl font-bold tracking-tight">{CONFIG.appName}</h1>
        <p className="text-sm text-sky-100 mt-1">Smart financial calculators for your pocket</p>
      </div>

      {/* Grid of Calculators */}
      <div className="grid grid-cols-2 gap-3">
        {calculatorsList.map((calc) => {
          const iconSrc = imageIconMap[calc.id] || imageIconMap.emi;
          return (
            <button
              key={calc.id}
              onClick={() => onSelectCalculator(calc.id)}
              className="bg-gradient-to-br from-sky-50 via-teal-50/40 to-emerald-50 dark:bg-gradient-to-br dark:from-slate-950 dark:via-zinc-900 dark:to-slate-900 border border-sky-200/80 dark:border-teal-500/30 p-4 rounded-2xl text-left shadow-sm hover:shadow-md hover:border-teal-400 dark:hover:border-teal-400 transition-all active:scale-95 flex flex-col justify-between group min-h-[90px]"
            >
              <div className="w-10 h-10 rounded-xl overflow-hidden shadow-sm mb-2 border border-sky-300/60 dark:border-teal-500/40">
                <img src={iconSrc} alt={calc.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-sky-950 dark:text-zinc-100">{calc.name}</h3>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
