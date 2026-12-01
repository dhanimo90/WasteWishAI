import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from 'react';
import { loadHistory, saveHistory, loadLocale, saveLocale } from '@/lib/storage';
import i18n from '@/i18n';
import type { ScanResult, Locale } from '@/lib/types';

interface AppContextValue {
  history: ScanResult[];
  locale: Locale;
  isLoading: boolean;
  addScan: (result: ScanResult) => void;
  deleteScan: (id: string) => void;
  clearHistory: () => void;
  setLocale: (locale: Locale) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [locale, setLocaleState] = useState<Locale>('en');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function init() {
      const [storedHistory, storedLocale] = await Promise.all([
        loadHistory(),
        loadLocale(),
      ]);
      setHistory(storedHistory);
      setLocaleState(storedLocale);
      await i18n.changeLanguage(storedLocale);
      setIsLoading(false);
    }
    init();
  }, []);

  const addScan = useCallback((result: ScanResult) => {
    setHistory((prev) => {
      const updated = [result, ...prev];
      saveHistory(updated);
      return updated;
    });
  }, []);

  const deleteScan = useCallback((id: string) => {
    setHistory((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      saveHistory(updated);
      return updated;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    saveHistory([]);
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    i18n.changeLanguage(newLocale);
    saveLocale(newLocale);
  }, []);

  return (
    <AppContext.Provider
      value={{ history, locale, isLoading, addScan, deleteScan, clearHistory, setLocale }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
}
