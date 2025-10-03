'use server';
/**
 * @fileOverview Summarizes the client's needs from a job description.
 *
 * - summarizeClientNeeds - A function that summarizes the client's needs.
 * - SummarizeClientNeedsInput - The input type for the summarizeClientNeeds function.
 * - SummarizeClientNeedsOutput - The return type for the summarizeClientNeeds function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeClientNeedsInputSchema = z.object({
  jobDescription: z.string().describe('The job description to summarize.'),
  sampleProposals: z.string().optional().describe('Optional sample proposals in JSON format to incorporate domain knowledge.'),
});
export type SummarizeClientNeedsInput = z.infer<typeof SummarizeClientNeedsInputSchema>;

const SummarizeClientNeedsOutputSchema = z.object({
  summary: z.string().describe('A summary of the client needs in 2-3 bullet points.'),
});
export type SummarizeClientNeedsOutput = z.infer<typeof SummarizeClientNeedsOutputSchema>;

export async function summarizeClientNeeds(input: SummarizeClientNeedsInput): Promise<SummarizeClientNeedsOutput> {
  return summarizeClientNeedsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeClientNeedsPrompt',
  input: {schema: SummarizeClientNeedsInputSchema},
  output: {schema: SummarizeClientNeedsOutputSchema},
  prompt: `You are an AI assistant helping to summarize client needs from a job description.

  Your goal is to provide a concise summary of the client's needs in 2-3 bullet points.

  Consider the following job description:
  {{jobDescription}}

  {{#if sampleProposals}}
  Incorporate domain knowledge from these sample proposals (JSON format):
  {{sampleProposals}}
  {{/if}}

  Summary (2-3 bullet points):`,
});

const summarizeClientNeedsFlow = ai.defineFlow(
  {
    name: 'summarizeClientNeedsFlow',
    inputSchema: SummarizeClientNeedsInputSchema,
    outputSchema: SummarizeClientNeedsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
