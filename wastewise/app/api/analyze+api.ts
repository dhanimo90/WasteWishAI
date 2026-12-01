import { analyzeWasteImage, GeminiError } from '@/lib/gemini';
import { imageToBase64 } from '@/lib/imageUtils';
import * as FileSystem from 'expo-file-system';

const MAX_SIZE = 10 * 1024 * 1024; // 10 MB
const ACCEPTED_MIME = ['image/jpeg', 'image/png', 'image/jpg'];

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get('content-type') ?? '';
    if (!contentType.includes('multipart/form-data')) {
      return Response.json(
        { error: 'Expected multipart/form-data', code: 'INVALID_IMAGE' },
        { status: 400 },
      );
    }

    const formData = await request.formData();
    const imageFile = (formData as unknown as { get: (key: string) => File | null }).get('image');

    if (!imageFile) {
      return Response.json(
        { error: 'No image provided', code: 'INVALID_IMAGE' },
        { status: 400 },
      );
    }

    const mimeType = imageFile.type;
    if (!ACCEPTED_MIME.includes(mimeType)) {
      return Response.json(
        { error: 'Invalid image format. Use JPEG or PNG.', code: 'INVALID_IMAGE' },
        { status: 400 },
      );
    }

    if (imageFile.size > MAX_SIZE) {
      return Response.json(
        { error: 'Image too large. Maximum 10MB.', code: 'INVALID_IMAGE' },
        { status: 400 },
      );
    }

    // Convert to base64
    const arrayBuffer = await imageFile.arrayBuffer();
    const bytes = new Uint8Array(arrayBuffer);
    let binary = '';
    for (let i = 0; i < bytes.length; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    const base64 = btoa(binary);

    const normalizedMime = mimeType === 'image/jpg' ? 'image/jpeg' : mimeType as 'image/jpeg' | 'image/png';

    const result = await analyzeWasteImage(base64, normalizedMime);

    return Response.json(result, { status: 200 });
  } catch (err) {
    if (err instanceof GeminiError) {
      if (err.code === 'LOW_CONFIDENCE') {
        return Response.json(
          { error: err.message, code: 'LOW_CONFIDENCE' },
          { status: 422 },
        );
      }
      return Response.json(
        { error: err.message, code: 'GEMINI_ERROR' },
        { status: 502 },
      );
    }
    console.error('[/api/analyze] Unexpected error:', err);
    return Response.json(
      { error: 'Internal server error', code: 'SERVER_ERROR' },
      { status: 500 },
    );
  }
}
