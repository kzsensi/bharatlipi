'use server';

/**
 * @fileOverview Translates and transliterates text from an image to a specified Indian script.
 *
 * - translateImageText - A function that handles the translation and transliteration process.
 * - TranslateImageTextInput - The input type for the translateImageText function.
 * - TranslateImageTextOutput - The return type for the translateImageText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TranslateImageTextInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo containing text, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  targetScript: z.string().describe('The target Indian script for translation and transliteration.'),
});
export type TranslateImageTextInput = z.infer<typeof TranslateImageTextInputSchema>;

const TranslateImageTextOutputSchema = z.object({
  originalText: z.string().describe('The original text detected in the image.'),
  translatedText: z.string().describe('The translated text in the target script.'),
  transliteratedText: z.string().describe('The transliterated text in the target script.'),
});
export type TranslateImageTextOutput = z.infer<typeof TranslateImageTextOutputSchema>;

export async function translateImageText(input: TranslateImageTextInput): Promise<TranslateImageTextOutput> {
  return translateImageTextFlow(input);
}

const translateImageTextPrompt = ai.definePrompt({
  name: 'translateImageTextPrompt',
  input: {schema: TranslateImageTextInputSchema},
  output: {schema: TranslateImageTextOutputSchema},
  prompt: `You are an AI expert in language translation and transliteration, especially for Indian languages.

You will receive an image containing text. Your task is to:

1.  **Extract the text** from the image.
2.  **Translate** the extracted text into the target script: {{{targetScript}}}.
3.  **Transliterate** the extracted text into the target script: {{{targetScript}}}. The transliteration should represent how the original text is pronounced.

Here is the image:
{{media url=photoDataUri}}

Return the original text, the translated text, and the transliterated text as a JSON object.

Make sure the translated text accurately reflects the meaning of the original text, and the transliterated text accurately reflects the pronunciation.

{
  "originalText": "[Extracted text from the image]",
  "translatedText": "[Translation in {{{targetScript}}}]",
  "transliteratedText": "[Transliteration in {{{targetScript}}}]"
}
`,
});

const translateImageTextFlow = ai.defineFlow(
  {
    name: 'translateImageTextFlow',
    inputSchema: TranslateImageTextInputSchema,
    outputSchema: TranslateImageTextOutputSchema,
  },
  async input => {
    const {output} = await translateImageTextPrompt(input);
    return output!;
  }
);
