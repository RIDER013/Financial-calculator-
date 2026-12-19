/**
 * Settings screen with theme, currency, number format, and About / Privacy info.
 */
import React from 'react';
import { Moon, Sun, Monitor, DollarSign, Hash, Trash2, Info, ShieldCheck } from 'lucide-react';
import { CONFIG } from '../config';
import { translate, AppLanguage } from '../i18n';

interface SettingsProps {
  settings: {
    theme: string;
    currency: string;
    numberFormat: string;
    language?: AppLanguage;
  };
  onUpdateSettings: (newSettings: Record<string, string>) => void;
  onClearHistory: () => void;
  language: AppLanguage;
}

export function Settings({ settings, onUpdateSettings, onClearHistory, language }: SettingsProps) {
  const t = (value: string) => translate(value, language);
  const handleThemeChange = (theme: string) => {
    onUpdateSettings({ theme });
  };

  const handleCurrencyChange = (currency: string) => {
    onUpdateSettings({ currency });
  };

  const handleFormatChange = (numberFormat: string) => {
    onUpdateSettings({ numberFormat });
  };

  return (
    <div className="pb-28 px-4 pt-4 max-w-md mx-auto space-y-4">
      <div>
        <h2 className="font-bold text-lg text-theme-main">{t('Settings')}</h2>
        <p className="text-xs text-theme-muted">{t('Customize your app preferences')}</p>
      </div>

      {/* Language Section */}
      <div className="bg-theme-card border border-theme p-4 rounded-2xl shadow-sm space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-theme-muted">{t('Language')}</h3>
        <p className="text-xs text-theme-muted">{t('Choose your preferred language')}</p>
        <select value={language} onChange={(e) => onUpdateSettings({ language: e.target.value })} className="w-full bg-theme-surface border border-theme rounded-xl px-3 py-2 text-sm text-theme-main">
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="mr">मराठी</option>
        </select>
      </div>

      {/* Theme Section */}
      <div className="bg-theme-card border border-theme p-4 rounded-2xl shadow-sm space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
          <Sun size={14} /> {t('Theme Appearance')}
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'light', label: 'Light', icon: Sun },
            { id: 'dark', label: 'Dark', icon: Moon },
            { id: 'system', label: 'System', icon: Monitor },
          ].map((item) => {
            const Icon = item.icon;
            const active = settings.theme === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleThemeChange(item.id)}
                className={`py-2 px-3 rounded-xl text-xs font-medium border flex items-center justify-center gap-1.5 transition-all ${
                  active ? 'bg-theme-primary text-white border-transparent shadow-sm' : 'bg-theme-surface border-theme text-theme-main'
                }`}
              >
                <Icon size={14} />
                <span>{t(item.label)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Currency Section */}
      <div className="bg-theme-card border border-theme p-4 rounded-2xl shadow-sm space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
          <DollarSign size={14} /> {t('Currency Symbol')}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {CONFIG.currencies.map((curr) => {
            const active = settings.currency === curr.symbol;
            return (
              <button
                key={curr.code}
                onClick={() => handleCurrencyChange(curr.symbol)}
                className={`py-2 px-3 rounded-xl text-xs font-medium border text-left flex items-center justify-between transition-all ${
                  active ? 'bg-theme-primary text-white border-transparent shadow-sm' : 'bg-theme-surface border-theme text-theme-main'
                }`}
              >
                <span>{t(curr.name)}</span>
                <span className="font-bold text-sm">{curr.symbol}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Number Format Section */}
      <div className="bg-theme-card border border-theme p-4 rounded-2xl shadow-sm space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
          <Hash size={14} /> {t('Number Formatting')}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {[
            { id: 'indian', label: 'Indian (12,34,567)', desc: 'Lakhs & Crores' },
            { id: 'international', label: 'International (1,234,567)', desc: 'Millions & Billions' },
          ].map((item) => {
            const active = settings.numberFormat === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleFormatChange(item.id)}
                className={`py-2.5 px-3 rounded-xl text-xs border text-left transition-all ${
                  active ? 'bg-theme-primary text-white border-transparent shadow-sm' : 'bg-theme-surface border-theme text-theme-main'
                }`}
              >
                <div className="font-semibold">{t(item.label)}</div>
                <div className={`text-[10px] mt-0.5 ${active ? 'text-blue-100' : 'text-theme-muted'}`}>{t(item.desc)}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-theme-card border border-theme p-4 rounded-2xl shadow-sm space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
          <Trash2 size={14} /> {t('Data Management')}
        </h3>
        <button
          onClick={onClearHistory}
          className="w-full py-2.5 px-4 rounded-xl text-xs font-medium border border-red-500/30 text-red-500 hover:bg-red-500/10 transition-colors flex items-center justify-center gap-2"
        >
          <Trash2 size={16} />
          <span>{t('Clear All Calculation History')}</span>
        </button>
      </div>

      {/* About & Privacy */}
      <div className="bg-theme-card border border-theme p-4 rounded-2xl shadow-sm space-y-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
          <Info size={14} /> {t('About & Privacy')}
        </h3>
        <div className="space-y-2 text-xs text-theme-muted">
          <p className="font-semibold text-theme-main">{CONFIG.appName} v1.0.0</p>
          <p>
            {t("A high-performance mobile-first financial calculator suite designed for fast, accurate local computations.")}
          </p>
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-start gap-2 mt-2">
            <ShieldCheck size={16} className="shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold block">{t('100% Private & Offline')}</span>
              <span>{t("This app requires no camera, location, contacts, or login permissions. All calculations run locally on your device and your data stays private.")}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
