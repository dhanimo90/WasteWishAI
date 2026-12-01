import { z } from 'zod';

export const WasteCategorySchema = z.enum([
  'recyclable',
  'organic',
  'hazardous',
  'residual',
  'electronic',
  'unknown',
]);

export const RecyclabilitySchema = z.enum(['high', 'medium', 'low', 'not recyclable']);

export const ValueRangeSchema = z.object({
  min: z.number(),
  max: z.number(),
  unit: z.string(),
});

export const EnvironmentalImpactSchema = z.object({
  co2SavedKg: z.number(),
  waterSavedLitres: z.number(),
  notes: z.string(),
});

export const GeminiAnalysisResultSchema = z.object({
  objectName: z.string(),
  wasteCategory: WasteCategorySchema,
  materialType: z.string(),
  recyclability: RecyclabilitySchema,
  confidenceScore: z.number().min(0).max(1),
  contaminationNotes: z.string().nullable(),
  recyclingInstructions: z.array(z.string()),
  safetyPrecautions: z.array(z.string()),
  estimatedValue: ValueRangeSchema.nullable(),
  environmentalImpact: EnvironmentalImpactSchema.nullable(),
});

export type GeminiAnalysisResultSchema = z.infer<typeof GeminiAnalysisResultSchema>;
