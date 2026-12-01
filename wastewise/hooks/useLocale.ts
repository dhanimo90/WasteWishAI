import { useAppContext } from '@/context/AppContext';

/**
 * Convenience hook — returns the current locale and a setter.
 * Re-exports from AppContext so components don't need to import both.
 */
export function useLocale() {
  const { locale, setLocale } = useAppContext();
  return { locale, setLocale };
}
