export type WasteCategory =
  | 'recyclable'
  | 'organic'
  | 'hazardous'
  | 'residual'
  | 'electronic'
  | 'unknown';

export type Recyclability = 'high' | 'medium' | 'low' | 'not recyclable';

export interface ValueRange {
  min: number;
  max: number;
  unit: string;
}

export interface EnvironmentalImpact {
  co2SavedKg: number;
  waterSavedLitres: number;
  notes: string;
}

export interface ScanResult {
  id: string;
  timestamp: string;
  imageUri: string;
  objectName: string;
  wasteCategory: WasteCategory;
  materialType: string;
  recyclability: Recyclability;
  confidenceScore: number;
  contaminationNotes: string | null;
  recyclingInstructions: string[];
  safetyPrecautions: string[];
  estimatedValue: ValueRange | null;
  environmentalImpact: EnvironmentalImpact | null;
}

export interface ImpactStats {
  totalScans: number;
  totalCo2SavedKg: number;
  totalWaterSavedLitres: number;
  categoryBreakdown: Record<WasteCategory, number>;
}

export type Locale = 'en' | 'id';

// API types
export interface GeminiAnalysisResult {
  objectName: string;
  wasteCategory: WasteCategory;
  materialType: string;
  recyclability: Recyclability;
  confidenceScore: number;
  contaminationNotes: string | null;
  recyclingInstructions: string[];
  safetyPrecautions: string[];
  estimatedValue: ValueRange | null;
  environmentalImpact: EnvironmentalImpact | null;
}

export interface ApiError {
  error: string;
  code: 'INVALID_IMAGE' | 'LOW_CONFIDENCE' | 'GEMINI_ERROR' | 'SERVER_ERROR';
}

export type ApiResponse = GeminiAnalysisResult | ApiError;
