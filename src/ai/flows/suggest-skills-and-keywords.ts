'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant skills and keywords based on a job description.
 *
 * - suggestSkillsAndKeywords - A function that takes a job description as input and returns a list of suggested skills and keywords.
 * - SuggestSkillsAndKeywordsInput - The input type for the suggestSkillsAndKeywords function.
 * - SuggestSkillsAndKeywordsOutput - The output type for the suggestSkillsAndKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSkillsAndKeywordsInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The job description to extract skills and keywords from.'),
});
export type SuggestSkillsAndKeywordsInput = z.infer<
  typeof SuggestSkillsAndKeywordsInputSchema
>;

const SuggestSkillsAndKeywordsOutputSchema = z.object({
  skillsAndKeywords: z
    .array(z.string())
    .describe('A list of suggested skills and keywords.'),
});
export type SuggestSkillsAndKeywordsOutput = z.infer<
  typeof SuggestSkillsAndKeywordsOutputSchema
>;

export async function suggestSkillsAndKeywords(
  input: SuggestSkillsAndKeywordsInput
): Promise<SuggestSkillsAndKeywordsOutput> {
  return suggestSkillsAndKeywordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSkillsAndKeywordsPrompt',
  input: {schema: SuggestSkillsAndKeywordsInputSchema},
  output: {schema: SuggestSkillsAndKeywordsOutputSchema},
  prompt: `You are an expert in identifying relevant skills and keywords from job descriptions.

  Based on the following job description, suggest a list of skills and keywords that would be relevant for a proposal.
  Return them as a JSON array.

  Job Description: {{{jobDescription}}} `,
});

const suggestSkillsAndKeywordsFlow = ai.defineFlow(
  {
    name: 'suggestSkillsAndKeywordsFlow',
    inputSchema: SuggestSkillsAndKeywordsInputSchema,
    outputSchema: SuggestSkillsAndKeywordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
