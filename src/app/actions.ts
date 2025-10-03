'use server';

import { generateProposalDraft } from '@/ai/flows/generate-proposal-draft';
import { suggestSkillsAndKeywords } from '@/ai/flows/suggest-skills-and-keywords';
import { summarizeClientNeeds } from '@/ai/flows/summarize-client-needs';
import type { GenerateProposalResult } from '@/lib/types';

export async function generateProposal(
  jobDescription: string
): Promise<{ data: GenerateProposalResult | null; error: string | null }> {
  if (!jobDescription) {
    return { data: null, error: 'Job description cannot be empty.' };
  }

  try {
    const [summaryRes, draftRes, skillsRes] = await Promise.all([
      summarizeClientNeeds({ jobDescription }),
      generateProposalDraft({ jobDescription }),
      suggestSkillsAndKeywords({ jobDescription }),
    ]);

    const result: GenerateProposalResult = {
      summary: summaryRes.summary,
      draft: draftRes.proposalDraft,
      skills: skillsRes.skillsAndKeywords,
    };

    return { data: result, error: null };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
    return { data: null, error: `Failed to generate proposal: ${errorMessage}. Please try again.` };
  }
}
