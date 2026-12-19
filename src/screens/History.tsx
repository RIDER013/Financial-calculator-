/**
 * History screen displaying saved calculations with reopen and delete functionality.
 */
import React, { useState, useEffect } from 'react';
import { Trash2, ArrowRight, Clock, Calculator as CalcIcon } from 'lucide-react';
import { getSavedHistory, deleteHistoryItem, clearAllHistory } from '../utils/storage';
import { formatCurrency } from '../utils/formatNumber';
import { translate, AppLanguage } from '../i18n';

interface HistoryItem {
  id: string;
  calculatorId: string;
  calculatorName: string;
  inputs: Record<string, any>;
  mainResult: number | string;
  isCurrency?: boolean;
  date: string;
}

interface HistoryProps {
  onReopen: (calcId: string, inputs: Record<string, any>) => void;
  currency: string;
  numberFormat: string;
  language: AppLanguage;
}

export function History({ onReopen, currency, numberFormat, language }: HistoryProps) {
  const t = (value: string) => translate(value, language);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    setHistory(getSavedHistory());
  }, []);

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = deleteHistoryItem(id);
    setHistory(updated);
  };

  const handleClearAll = () => {
    if (window.confirm(t('Are you sure you want to clear all saved calculations?'))) {
      const updated = clearAllHistory();
      setHistory(updated);
    }
  };

  return (
    <div className="pb-28 px-4 pt-4 max-w-md mx-auto">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-bold text-lg text-theme-main">{t('Saved History')}</h2>
          <p className="text-xs text-theme-muted">{t('Access your previous calculations')}</p>
        </div>
        {history.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-xs text-red-500 font-medium hover:underline flex items-center gap-1 bg-red-500/10 px-3 py-1.5 rounded-xl active:scale-95"
          >
            <Trash2 size={14} /> {t('Clear All')}
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="bg-theme-card border border-theme rounded-2xl p-8 text-center mt-12">
          <div className="w-12 h-12 rounded-full bg-blue-500/10 text-theme-primary flex items-center justify-center mx-auto mb-3">
            <Clock size={24} />
          </div>
          <h3 className="font-semibold text-sm text-theme-main">{t('No saved calculations yet')}</h3>
          <p className="text-xs text-theme-muted mt-1">{t('Tap "Save Result" on any calculator screen to store it here.')}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((item) => (
            <div
              key={item.id}
              onClick={() => onReopen(item.calculatorId, item.inputs)}
              className="bg-theme-card border border-theme p-4 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center justify-between group active:scale-[0.99]"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-blue-500/10 text-theme-primary flex items-center justify-center">
                    <CalcIcon size={14} />
                  </span>
                  <span className="font-semibold text-sm text-theme-main">{t(item.calculatorName)}</span>
                </div>
                <div className="text-xs font-bold text-theme-primary pl-9">
                  {item.isCurrency && typeof item.mainResult === 'number'
                    ? formatCurrency(item.mainResult, currency, numberFormat)
                    : item.mainResult}
                </div>
                <div className="text-[10px] text-theme-muted pl-9">
                  {new Date(item.date).toLocaleDateString()} at {new Date(item.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={(e) => handleDelete(item.id, e)}
                  className="p-2 text-theme-muted hover:text-red-500 rounded-lg hover:bg-red-500/10 transition-colors"
                  title={t("Delete")}
                >
                  <Trash2 size={16} />
                </button>
                <span className="text-theme-muted group-hover:text-theme-primary transition-colors">
                  <ArrowRight size={16} />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
