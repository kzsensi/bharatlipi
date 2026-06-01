'use server';

/**
 * @fileOverview A flow to transliterate text from an image into a user-selected Indian script.
 *
 * - transliterateImageText - A function that handles the text extraction and transliteration process.
 * - TransliterateImageTextInput - The input type for the transliterateImageText function.
 * - TransliterateImageTextOutput - The return type for the transliterateImageText function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TransliterateImageTextInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of text, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  targetScript: z
    .string()
    .describe('The target Indian script to transliterate the text into.'),
});
export type TransliterateImageTextInput = z.infer<
  typeof TransliterateImageTextInputSchema
>;

const TransliterateImageTextOutputSchema = z.object({
  originalText: z.string().describe('The original text extracted from the image.'),
  transliteratedText: z
    .string()
    .describe('The transliterated text in the target script.'),
  translatedText: z.string().describe('The translated text in the target script.'),
});
export type TransliterateImageTextOutput = z.infer<
  typeof TransliterateImageTextOutputSchema
>;

export async function transliterateImageText(
  input: TransliterateImageTextInput
): Promise<TransliterateImageTextOutput> {
  return transliterateImageTextFlow(input);
}

const transliterateImageTextPrompt = ai.definePrompt({
  name: 'transliterateImageTextPrompt',
  input: {schema: TransliterateImageTextInputSchema},
  output: {schema: TransliterateImageTextOutputSchema},
  prompt: `You are an expert in extracting text from images and transliterating it into various Indian scripts.

  The user will provide an image of text and the target script they want the text to be transliterated into.

  Extract the text from the image, then transliterate it into the specified script. Also translate the extracted text into the specified script. 

  Image: {{media url=photoDataUri}}
  Target Script: {{{targetScript}}}

  Original Text:
  Transliterated Text:
  Translated Text:`,
});

const transliterateImageTextFlow = ai.defineFlow(
  {
    name: 'transliterateImageTextFlow',
    inputSchema: TransliterateImageTextInputSchema,
    outputSchema: TransliterateImageTextOutputSchema,
  },
  async input => {
    const {output} = await transliterateImageTextPrompt(input);
    return output!;
  }
);
