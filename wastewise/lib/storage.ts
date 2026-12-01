import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ScanResult, Locale } from './types';

const HISTORY_KEY = '@wastewise/history';
const LOCALE_KEY = '@wastewise/locale';
const MAX_HISTORY = 100;

export async function loadHistory(): Promise<ScanResult[]> {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown[] = JSON.parse(raw);
    // Filter out corrupted entries
    return parsed.filter((item): item is ScanResult => {
      return (
        typeof item === 'object' &&
        item !== null &&
        'id' in item &&
        'timestamp' in item &&
        'objectName' in item
      );
    });
  } catch (err) {
    console.error('[storage] loadHistory error:', err);
    return [];
  }
}

export async function saveHistory(history: ScanResult[]): Promise<void> {
  try {
    const trimmed = history.slice(0, MAX_HISTORY);
    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(trimmed));
  } catch (err) {
    console.error('[storage] saveHistory error:', err);
  }
}

export async function loadLocale(): Promise<Locale> {
  try {
    const raw = await AsyncStorage.getItem(LOCALE_KEY);
    if (raw === 'en' || raw === 'id') return raw;
    return 'en';
  } catch (err) {
    console.error('[storage] loadLocale error:', err);
    return 'en';
  }
}

export async function saveLocale(locale: Locale): Promise<void> {
  try {
    await AsyncStorage.setItem(LOCALE_KEY, locale);
  } catch (err) {
    console.error('[storage] saveLocale error:', err);
  }
}
