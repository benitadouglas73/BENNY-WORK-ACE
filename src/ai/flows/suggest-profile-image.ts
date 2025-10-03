'use server';

/**
 * @fileOverview Suggests a profile image or logo idea based on the job description.
 *
 * - suggestProfileImage - A function that suggests a profile image or logo idea.
 * - SuggestProfileImageInput - The input type for the suggestProfileImage function.
 * - SuggestProfileImageOutput - The return type for the suggestProfileImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProfileImageInputSchema = z.string().describe('The job description.');
export type SuggestProfileImageInput = z.infer<typeof SuggestProfileImageInputSchema>;

const SuggestProfileImageOutputSchema = z.string().describe('The suggested profile image or logo idea.');
export type SuggestProfileImageOutput = z.infer<typeof SuggestProfileImageOutputSchema>;

export async function suggestProfileImage(input: SuggestProfileImageInput): Promise<SuggestProfileImageOutput> {
  return suggestProfileImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProfileImagePrompt',
  input: {schema: SuggestProfileImageInputSchema},
  output: {schema: SuggestProfileImageOutputSchema},
  prompt: `Based on the following job description, suggest a profile image or logo idea that would be appropriate for a proposal:

Job Description: {{{input}}}

Suggestion:`,
});

const suggestProfileImageFlow = ai.defineFlow(
  {
    name: 'suggestProfileImageFlow',
    inputSchema: SuggestProfileImageInputSchema,
    outputSchema: SuggestProfileImageOutputSchema,
  },
  async input => {
    const {text} = await prompt(input);
    return text ?? '';
  }
);
