/**
 * Safe localStorage wrapper with error handling.
 */

const HISTORY_KEY = 'finora_history_v1';
const SETTINGS_KEY = 'finora_settings_v1';

export const defaultSettings = {
  theme: 'system', // 'light' | 'dark' | 'system'
  currency: '₹',
  language: 'en',
  numberFormat: 'indian', // 'indian' | 'international'
};

export function getSavedHistory() {
  try {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Error reading history from storage:', e);
    return [];
  }
}

export function saveHistoryItem(item) {
  try {
    const history = getSavedHistory();
    const newItem = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      ...item,
    };
    const updated = [newItem, ...history].slice(0, 100); // keep max 100 items
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error saving history:', e);
    return getSavedHistory();
  }
}

export function deleteHistoryItem(id) {
  try {
    const history = getSavedHistory();
    const updated = history.filter(item => item.id !== id);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error deleting history item:', e);
    return getSavedHistory();
  }
}

export function clearAllHistory() {
  try {
    localStorage.removeItem(HISTORY_KEY);
    return [];
  } catch (e) {
    console.error('Error clearing history:', e);
    return [];
  }
}

export function getSavedSettings() {
  try {
    const data = localStorage.getItem(SETTINGS_KEY);
    return data ? { ...defaultSettings, ...JSON.parse(data) } : defaultSettings;
  } catch (e) {
    console.error('Error reading settings:', e);
    return defaultSettings;
  }
}

export function saveSettings(settings) {
  try {
    const current = getSavedSettings();
    const updated = { ...current, ...settings };
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.error('Error saving settings:', e);
    return defaultSettings;
  }
}
