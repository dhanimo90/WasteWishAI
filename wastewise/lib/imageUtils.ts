import * as ImageManipulator from 'expo-image-manipulator';
import * as FileSystem from 'expo-file-system';

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_DIMENSION = 1024;
const ACCEPTED_EXTENSIONS = ['.jpg', '.jpeg', '.png'];

export class ImageValidationError extends Error {
  code: 'INVALID_FORMAT' | 'TOO_LARGE';
  constructor(message: string, code: 'INVALID_FORMAT' | 'TOO_LARGE') {
    super(message);
    this.code = code;
  }
}

export async function validateImage(uri: string): Promise<void> {
  const lower = uri.toLowerCase();
  const isValidExt = ACCEPTED_EXTENSIONS.some((ext) => lower.includes(ext));
  if (!isValidExt) {
    throw new ImageValidationError(
      'Invalid image format. Please use JPEG or PNG.',
      'INVALID_FORMAT',
    );
  }

  try {
    const info = await FileSystem.getInfoAsync(uri, { size: true });
    if (info.exists && 'size' in info && info.size !== undefined && info.size > MAX_SIZE_BYTES) {
      throw new ImageValidationError('Image too large. Maximum size is 10MB.', 'TOO_LARGE');
    }
  } catch (err) {
    if (err instanceof ImageValidationError) throw err;
    // If we can't check size, proceed — server will reject if too large
  }
}

export async function resizeImage(uri: string): Promise<string> {
  const result = await ImageManipulator.manipulateAsync(
    uri,
    [{ resize: { width: MAX_DIMENSION, height: MAX_DIMENSION } }],
    { compress: 0.85, format: ImageManipulator.SaveFormat.JPEG },
  );
  return result.uri;
}

export async function imageToBase64(uri: string): Promise<string> {
  const base64 = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  return base64;
}

export function imageToFormData(uri: string): FormData {
  const form = new FormData();
  const filename = uri.split('/').pop() ?? 'image.jpg';
  const match = /\.(\w+)$/.exec(filename);
  const type = match ? `image/${match[1]}` : 'image/jpeg';
  // React Native FormData accepts this object shape
  form.append('image', { uri, name: filename, type } as unknown as Blob);
  return form;
}
