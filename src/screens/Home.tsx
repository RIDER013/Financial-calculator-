/**
 * Home screen with 2-column grid of calculator tiles and banner ad placeholder.
 */
import React from 'react';
import { 
  CreditCard, TrendingUp, ArrowDownLeft, DollarSign, 
  Shield, Repeat, Award, Percent, PieChart, GitCompare, LucideIcon 
} from 'lucide-react';
import { CALCULATORS } from '../calculatorsConfig';
import { CONFIG } from '../config';

const iconMap: Record<string, LucideIcon> = {
  CreditCard: CreditCard,
  TrendingUp: TrendingUp,
  ArrowDownLeft: ArrowDownLeft,
  DollarSign: DollarSign,
  Shield: Shield,
  Repeat: Repeat,
  Award: Award,
  Percent: Percent,
  PieChart: PieChart,
  GitCompare: GitCompare,
};

interface HomeProps {
  onSelectCalculator: (id: string, inputs?: any) => void;
}

export function Home({ onSelectCalculator }: HomeProps) {
  const calculatorsList = Object.values(CALCULATORS);

  return (
    <div className="pb-24 px-4 pt-4 max-w-md mx-auto">
      {/* App Header Banner */}
      <div className="mb-6 bg-theme-primary text-white p-5 rounded-2xl shadow-lg relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-white/10 rounded-full blur-xl pointer-events-none" />
        <h1 className="text-2xl font-bold tracking-tight">{CONFIG.appName}</h1>
        <p className="text-sm text-blue-100 mt-1">Smart financial calculators for your pocket</p>
      </div>

      {/* Grid of Calculators */}
      <div className="grid grid-cols-2 gap-3">
        {calculatorsList.map((calc) => {
          const IconComponent = iconMap[calc.icon] || CreditCard;
          return (
            <button
              key={calc.id}
              onClick={() => onSelectCalculator(calc.id)}
              className="bg-theme-card border border-theme p-4 rounded-2xl text-left shadow-sm hover:shadow-md transition-all active:scale-95 flex flex-col justify-between group min-h-[110px]"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-theme-primary flex items-center justify-center mb-3 group-hover:bg-theme-primary group-hover:text-white transition-colors">
                <IconComponent size={22} />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-theme-main">{calc.name}</h3>
                <p className="text-xs text-theme-muted line-clamp-1 mt-0.5">{calc.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Banner Ad Placeholder Area (Controlled from config.js) */}
      {CONFIG.adConfig.enabled && (
        <div className="mt-6 p-3 bg-theme-card border border-theme/60 rounded-xl text-center text-xs text-theme-muted flex items-center justify-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{CONFIG.adConfig.bannerText}</span>
        </div>
      )}
    </div>
  );
}
