// SERVER-SIDE ONLY — do not import this in client components
import { GoogleGenerativeAI } from '@google/generative-ai';
import { GeminiAnalysisResultSchema } from './schemas';
import type { GeminiAnalysisResult } from './types';

const PROMPT = `You are a waste classification expert. Analyze the image and return ONLY valid JSON with no markdown, no code fences, no explanation.

Return exactly this structure:
{
  "objectName": "string - common name of the item",
  "wasteCategory": "recyclable|organic|hazardous|residual|electronic|unknown",
  "materialType": "string - primary material e.g. PET plastic, aluminium, cardboard",
  "recyclability": "high|medium|low|not recyclable",
  "confidenceScore": 0.0-1.0,
  "contaminationNotes": "string describing any contamination, or null",
  "recyclingInstructions": ["step 1", "step 2", "step 3"],
  "safetyPrecautions": ["precaution 1"] or [],
  "estimatedValue": { "min": number, "max": number, "unit": "USD/kg" } or null,
  "environmentalImpact": { "co2SavedKg": number, "waterSavedLitres": number, "notes": "string" } or null
}

Rules:
- If confidenceScore is below 0.5, set wasteCategory to "unknown".
- Do NOT invent recycling regulations or specific market prices not supported by general knowledge.
- estimatedValue must be null unless you have documented general price ranges for this material type.
- environmentalImpact must be null unless values are based on established estimates (e.g. aluminium recycling saves ~9 kg CO2 per kg).
- recyclingInstructions must be practical, actionable steps specific to this material.
- Return ONLY the JSON object. Nothing else.`;

export class GeminiError extends Error {
  code: 'GEMINI_ERROR' | 'LOW_CONFIDENCE' | 'PARSE_ERROR';
  constructor(message: string, code: 'GEMINI_ERROR' | 'LOW_CONFIDENCE' | 'PARSE_ERROR') {
    super(message);
    this.code = code;
  }
}

export async function analyzeWasteImage(
  imageBase64: string,
  mimeType: 'image/jpeg' | 'image/png',
): Promise<GeminiAnalysisResult> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new GeminiError('Gemini API key not configured', 'GEMINI_ERROR');
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  let responseText: string;
  try {
    const result = await model.generateContent([
      PROMPT,
      {
        inlineData: {
          mimeType,
          data: imageBase64,
        },
      },
    ]);
    responseText = result.response.text();
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : 'Unknown error';
    throw new GeminiError(`Gemini API error: ${msg}`, 'GEMINI_ERROR');
  }

  // Strip markdown code fences if Gemini wrapped the JSON
  let jsonText = responseText.trim();
  const fenceMatch = jsonText.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenceMatch) {
    jsonText = fenceMatch[1].trim();
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new GeminiError(`Failed to parse Gemini response: ${jsonText.slice(0, 200)}`, 'PARSE_ERROR');
  }

  const validated = GeminiAnalysisResultSchema.safeParse(parsed);
  if (!validated.success) {
    throw new GeminiError(
      `Invalid response schema: ${validated.error.message}`,
      'PARSE_ERROR',
    );
  }

  if (validated.data.confidenceScore < 0.5) {
    throw new GeminiError(
      'Confidence too low to classify waste reliably.',
      'LOW_CONFIDENCE',
    );
  }

  return validated.data;
}
