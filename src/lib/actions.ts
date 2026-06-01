
'use server';

import { translateImageText } from '@/ai/flows/translate-image-text';

export async function processImage(formData: FormData) {
  const photoDataUri = formData.get('photoDataUri') as string;
  const targetScript = formData.get('targetScript') as string;

  if (!photoDataUri || !targetScript) {
    return { success: false, error: 'Missing image or target script.' };
  }

  try {
    const result = await translateImageText({
      photoDataUri,
      targetScript,
    });
    return { success: true, data: result };
  } catch (e) {
    console.error(e);
    return {
      success: false,
      error: 'Failed to process the image. Please try again.',
    };
  }
}
