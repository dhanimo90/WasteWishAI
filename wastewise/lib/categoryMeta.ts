import { Colors } from './constants';
import type { WasteCategory, Recyclability } from './types';

export interface CategoryMeta {
  label: string;
  labelId: string; // Indonesian
  color: string;
  lightColor: string;
  emoji: string;
  description: string;
}

export const CATEGORY_META: Record<WasteCategory, CategoryMeta> = {
  recyclable: {
    label: 'Recyclable',
    labelId: 'Dapat Didaur Ulang',
    color: Colors.recyclable,
    lightColor: Colors.recyclableLight,
    emoji: '♻️',
    description: 'This item can be processed and recycled.',
  },
  organic: {
    label: 'Organic',
    labelId: 'Organik',
    color: Colors.organic,
    lightColor: Colors.organicLight,
    emoji: '🌿',
    description: 'Biodegradable organic waste.',
  },
  hazardous: {
    label: 'Hazardous',
    labelId: 'Berbahaya',
    color: Colors.hazardous,
    lightColor: Colors.hazardousLight,
    emoji: '⚠️',
    description: 'Requires special handling and disposal.',
  },
  residual: {
    label: 'Residual',
    labelId: 'Residu',
    color: Colors.residual,
    lightColor: Colors.residualLight,
    emoji: '🗑️',
    description: 'General waste that cannot be recycled.',
  },
  electronic: {
    label: 'Electronic',
    labelId: 'Elektronik',
    color: Colors.electronic,
    lightColor: Colors.electronicLight,
    emoji: '📱',
    description: 'E-waste requiring dedicated disposal.',
  },
  unknown: {
    label: 'Unknown',
    labelId: 'Tidak Diketahui',
    color: Colors.unknown,
    lightColor: Colors.unknownLight,
    emoji: '❓',
    description: 'Could not be classified with confidence.',
  },
};

export const RECYCLABILITY_META: Record<
  Recyclability,
  { label: string; labelId: string; color: string }
> = {
  high: { label: 'Highly Recyclable', labelId: 'Sangat Bisa Didaur Ulang', color: Colors.success },
  medium: { label: 'Moderately Recyclable', labelId: 'Cukup Bisa Didaur Ulang', color: Colors.warning },
  low: { label: 'Low Recyclability', labelId: 'Sulit Didaur Ulang', color: Colors.error },
  'not recyclable': { label: 'Not Recyclable', labelId: 'Tidak Bisa Didaur Ulang', color: Colors.residual },
};
