import { useMemo } from 'react';
import type { ScanResult, ImpactStats, WasteCategory } from '@/lib/types';

const DEFAULT_BREAKDOWN: Record<WasteCategory, number> = {
  recyclable: 0,
  organic: 0,
  hazardous: 0,
  residual: 0,
  electronic: 0,
  unknown: 0,
};

export function useImpactStats(history: ScanResult[]): ImpactStats {
  return useMemo(() => {
    let totalCo2 = 0;
    let totalWater = 0;
    const breakdown = { ...DEFAULT_BREAKDOWN };

    for (const scan of history) {
      if (scan.environmentalImpact) {
        totalCo2 += scan.environmentalImpact.co2SavedKg;
        totalWater += scan.environmentalImpact.waterSavedLitres;
      }
      breakdown[scan.wasteCategory] = (breakdown[scan.wasteCategory] ?? 0) + 1;
    }

    return {
      totalScans: history.length,
      totalCo2SavedKg: Math.round(totalCo2 * 100) / 100,
      totalWaterSavedLitres: Math.round(totalWater * 10) / 10,
      categoryBreakdown: breakdown,
    };
  }, [history]);
}
