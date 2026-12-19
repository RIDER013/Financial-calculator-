/**
 * Main App component with mobile phone container frame, bottom navigation, and screen router.
 */
import React, { useState, useEffect } from 'react';
import { Clock, Settings as SettingsIcon, Home as HomeIcon, LucideIcon } from 'lucide-react';
import { Home } from './screens/Home';
import { Calculator } from './screens/Calculator';
import { History } from './screens/History';
import { Settings } from './screens/Settings';
import { Assistant } from './screens/Assistant';
import { getSavedSettings, saveSettings, clearAllHistory } from './utils/storage';
import { translate } from './i18n';
export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'history' | 'settings' | 'calculator'>('home');
  const [activeCalcId, setActiveCalcId] = useState<string | null>(null);
  const [calcInitialInputs, setCalcInitialInputs] = useState<Record<string, any> | undefined>(undefined);
  const [settings, setSettings] = useState(getSavedSettings());

  // Handle theme application
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else if (settings.theme === 'light') {
      root.classList.remove('dark');
    } else {
      // System
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
    }
  }, [settings.theme]);

  const handleSelectCalculator = (calcId: string, inputs?: Record<string, any>) => {
    setActiveCalcId(calcId);
    setCalcInitialInputs(inputs);
    setActiveTab('calculator');
  };

  const handleUpdateSettings = (newSettings: Record<string, string>) => {
    const updated = saveSettings(newSettings);
    setSettings(updated);
  };

  const handleClearHistory = () => {
    if (window.confirm(translate('Clear all calculation history?', settings.language || 'en'))) {
      clearAllHistory();
      alert(translate('History cleared successfully.', settings.language || 'en'));
    }
  };

  return (
    <div className="min-h-screen bg-theme-background text-theme-main flex justify-center items-start">
      {/* Mobile Frame Container (Simulating 360px wide phone feel with responsive scaling) */}
      <div className="w-full max-w-md min-h-screen bg-theme-background shadow-2xl relative flex flex-col justify-between border-x border-theme">
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto">
          {activeTab === 'home' && (
            <Home onSelectCalculator={handleSelectCalculator} language={settings.language || 'en'} />
          )}
          {activeTab === 'calculator' && activeCalcId && (
            <Calculator
              calcId={activeCalcId}
              initialInputs={calcInitialInputs}
              onBack={() => setActiveTab('home')}
              currency={settings.currency}
              numberFormat={settings.numberFormat}
              language={settings.language || 'en'}
            />
          )}
          {activeTab === 'history' && (
            <History
              onReopen={(calcId, inputs) => handleSelectCalculator(calcId, inputs)}
              currency={settings.currency}
              numberFormat={settings.numberFormat}
              language={settings.language || 'en'}
            />
          )}
          {activeTab === 'settings' && (
            <Settings
              settings={settings}
              onUpdateSettings={handleUpdateSettings}
              onClearHistory={handleClearHistory}
              language={settings.language || 'en'}
            />
          )}
</main>

        {/* Bottom Navigation Bar */}
        <nav className="absolute bottom-0 left-0 right-0 h-16 bg-theme-card border-t border-theme flex items-center justify-around px-1 z-50 shadow-lg">
          <NavItem
            icon={HomeIcon}
            label={translate("Home", settings.language || "en")}
            active={activeTab === 'home'}
            onClick={() => setActiveTab('home')}
          />
          <NavItem
            icon={Clock}
            label={translate("History", settings.language || "en")}
            active={activeTab === 'history'}
            onClick={() => setActiveTab('history')}
          />
<NavItem
            icon={SettingsIcon}
            label={translate("Settings", settings.language || "en")}
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
          />
        </nav>
        <Assistant onOpenCalculator={(calcId) => handleSelectCalculator(calcId)} language={settings.language || 'en'} />
      </div>
    </div>
  );
}

interface NavItemProps {
  icon: LucideIcon;
  label: string;
  active: boolean;
  onClick: () => void;
}

function NavItem({ icon: Icon, label, active, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition-all ${
        active ? 'text-theme-primary font-bold scale-105' : 'text-theme-muted hover:text-theme-main'
      }`}
    >
      <Icon size={20} className={active ? 'text-theme-primary' : 'text-theme-muted'} />
      <span className="text-[10px] mt-1">{label}</span>
    </button>
  );
}
