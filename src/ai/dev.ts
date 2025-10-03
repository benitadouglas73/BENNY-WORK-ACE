import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-profile-image.ts';
import '@/ai/flows/suggest-skills-and-keywords.ts';
import '@/ai/flows/generate-proposal-draft.ts';
import '@/ai/flows/summarize-client-needs.ts';