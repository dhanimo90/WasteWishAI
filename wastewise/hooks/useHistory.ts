import { useAppContext } from '@/context/AppContext';
import type { ScanResult } from '@/lib/types';

/**
 * Convenience hook for scan history CRUD.
 * Wraps AppContext to give a focused API for history operations.
 */
export function useHistory() {
  const { history, addScan, deleteScan, clearHistory } = useAppContext();

  function getById(id: string): ScanResult | undefined {
    return history.find((s) => s.id === id);
  }

  return { history, addScan, deleteScan, clearHistory, getById };
}
