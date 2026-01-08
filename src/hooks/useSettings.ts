import { useState, useEffect } from 'react';

interface Settings {
  testMode: boolean;
}

const STORAGE_KEY = 'petscan_settings';
const DEFAULT_SETTINGS: Settings = {
  testMode: true
};

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  }, []);

  const updateSettings = (updates: Partial<Settings>) => {
    const newSettings = { ...settings, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
    setSettings(newSettings);
  };

  const resetAll = () => {
    localStorage.removeItem('petscan_pets');
    localStorage.removeItem('petscan_history');
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  };

  return {
    settings,
    updateSettings,
    resetAll
  };
}
