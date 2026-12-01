import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { validateImage, resizeImage, imageToFormData } from '@/lib/imageUtils';
import { ImageValidationError } from '@/lib/imageUtils';
import { USE_MOCK, MOCK_RESULTS } from '@/lib/mockData';
import type { ScanResult, ApiError } from '@/lib/types';

type AnalysisState =
  | { status: 'idle' }
  | { status: 'validating' }
  | { status: 'uploading' }
  | { status: 'success'; result: ScanResult }
  | { status: 'error'; message: string; code?: string };

function friendlyError(code: string | undefined, raw: string): string {
  switch (code) {
    case 'LOW_CONFIDENCE':
      return 'The image is unclear or the item is unrecognisable. Please take a clearer photo with better lighting.';
    case 'INVALID_IMAGE':
      return raw;
    case 'GEMINI_ERROR':
      return 'AI service is temporarily unavailable. Please try again in a moment.';
    case 'SERVER_ERROR':
      return 'Something went wrong on our end. Please try again.';
    default:
      return raw || 'Failed to analyse image. Please try again.';
  }
}

export function useAnalysis() {
  const [state, setState] = useState<AnalysisState>({ status: 'idle' });

  const analyse = useCallback(async (imageUri: string): Promise<ScanResult | null> => {
    // --- Mock mode for demos when API is unavailable ---
    if (USE_MOCK) {
      setState({ status: 'validating' });
      await new Promise((r) => setTimeout(r, 800));
      setState({ status: 'uploading' });
      await new Promise((r) => setTimeout(r, 1200));

      const mockData = MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];
      const result: ScanResult = {
        id: uuidv4(),
        timestamp: new Date().toISOString(),
        imageUri,
        ...mockData,
      };
      setState({ status: 'success', result });
      return result;
    }

    // --- Real flow ---
    setState({ status: 'validating' });

    try {
      await validateImage(imageUri);
    } catch (err) {
      const msg =
        err instanceof ImageValidationError
          ? err.message
          : 'Invalid image. Please use a JPEG or PNG photo.';
      setState({ status: 'error', message: msg });
      return null;
    }

    setState({ status: 'uploading' });

    let resizedUri: string;
    try {
      resizedUri = await resizeImage(imageUri);
    } catch {
      resizedUri = imageUri;
    }

    const form = imageToFormData(resizedUri);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 20000);

      const response = await fetch('/api/analyze', {
        method: 'POST',
        body: form,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      let json: unknown;
      try {
        json = await response.json();
      } catch {
        setState({ status: 'error', message: 'Received an invalid response. Please try again.' });
        return null;
      }

      if (!response.ok) {
        const apiErr = json as ApiError;
        setState({
          status: 'error',
          message: friendlyError(apiErr.code, apiErr.error),
          code: apiErr.code,
        });
        return null;
      }

      const result: ScanResult = {
        id: uuidv4(),
        timestamp: new Date().toISOString(),
        imageUri: resizedUri,
        ...(json as object),
      } as ScanResult;

      setState({ status: 'success', result });
      return result;
    } catch (err: unknown) {
      const isTimeout = err instanceof Error && err.name === 'AbortError';
      const msg = isTimeout
        ? 'Request timed out after 20 seconds. Check your connection and try again.'
        : 'Network error. Please check your connection and try again.';
      setState({ status: 'error', message: msg });
      return null;
    }
  }, []);

  const reset = useCallback(() => {
    setState({ status: 'idle' });
  }, []);

  return { state, analyse, reset };
}
