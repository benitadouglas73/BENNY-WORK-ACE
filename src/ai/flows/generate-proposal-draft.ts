'use server';

/**
 * @fileOverview Generates a proposal draft based on the job description and a knowledge base.
 *
 * - generateProposalDraft - A function that generates a proposal draft.
 * - GenerateProposalDraftInput - The input type for the generateProposalDraft function.
 * - GenerateProposalDraftOutput - The return type for the generateProposalDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProposalDraftInputSchema = z.object({
  jobDescription: z.string().describe('The job description provided by the user.'),
  knowledgeBase: z.string().optional().describe('A knowledge base of successful proposals in JSON format.'),
});
export type GenerateProposalDraftInput = z.infer<typeof GenerateProposalDraftInputSchema>;

const GenerateProposalDraftOutputSchema = z.object({
  proposalDraft: z.string().describe('The generated proposal draft.'),
});
export type GenerateProposalDraftOutput = z.infer<typeof GenerateProposalDraftOutputSchema>;

export async function generateProposalDraft(input: GenerateProposalDraftInput): Promise<GenerateProposalDraftOutput> {
  return generateProposalDraftFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProposalDraftPrompt',
  input: {schema: GenerateProposalDraftInputSchema},
  output: {schema: GenerateProposalDraftOutputSchema},
  prompt: `You are a professional proposal writer. Generate a proposal draft based on the following job description and knowledge base.

Job Description: {{{jobDescription}}}
{{#if knowledgeBase}}
Knowledge Base: {{{knowledgeBase}}}
{{/if}}

Proposal Draft:`,
});

const generateProposalDraftFlow = ai.defineFlow(
  {
    name: 'generateProposalDraftFlow',
    inputSchema: GenerateProposalDraftInputSchema,
    outputSchema: GenerateProposalDraftOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
