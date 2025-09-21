'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting potential investor-fundraiser matches.
 *
 * It uses profile information and project requirements to identify relevant investors for fundraisers.
 * @fileOverview This file defines a Genkit flow for suggesting potential investor-fundraiser matches.
 *
 * @fileOverview This file defines a Genkit flow for suggesting potential investor-fundraiser matches.
 *
 * - suggestInvestorFundraiserMatches - A function that suggests potential investor matches.
 * - SuggestInvestorFundraiserMatchesInput - The input type for the suggestInvestorFundraiserMatches function.
 * - SuggestInvestorFundraiserMatchesOutput - The output type for the suggestInvestorFundraiserMatches function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestInvestorFundraiserMatchesInputSchema = z.object({
  fundraiserProfile: z
    .string()
    .describe('The profile information of the fundraiser.'),
  projectRequirements: z
    .string()
    .describe('The requirements of the fundraiser project.'),
  investorProfiles: z
    .array(z.string())
    .describe('Array of investor profiles to compare against.'),
});
export type SuggestInvestorFundraiserMatchesInput = z.infer<
  typeof SuggestInvestorFundraiserMatchesInputSchema
>;

const SuggestInvestorFundraiserMatchesOutputSchema = z.object({
  matches: z
    .array(z.string())
    .describe(
      'An array of investor profiles that are potential matches for the fundraiser.'
    ),
});
export type SuggestInvestorFundraiserMatchesOutput = z.infer<
  typeof SuggestInvestorFundraiserMatchesOutputSchema
>;

export async function suggestInvestorFundraiserMatches(
  input: SuggestInvestorFundraiserMatchesInput
): Promise<SuggestInvestorFundraiserMatchesOutput> {
  return suggestInvestorFundraiserMatchesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestInvestorFundraiserMatchesPrompt',
  input: {schema: SuggestInvestorFundraiserMatchesInputSchema},
  output: {schema: SuggestInvestorFundraiserMatchesOutputSchema},
  prompt: `You are an expert matchmaker connecting fundraisers with investors.

You will receive a fundraiser profile and their project requirements. You will also receive a list of investor profiles.

Your task is to identify the investor profiles that are the best matches for the fundraiser, based on their profile and project requirements.

Fundraiser Profile: {{{fundraiserProfile}}}
Project Requirements: {{{projectRequirements}}}

Investor Profiles:
{{#each investorProfiles}}
- {{{this}}}
{{/each}}

Matches:`,
});

const suggestInvestorFundraiserMatchesFlow = ai.defineFlow(
  {
    name: 'suggestInvestorFundraiserMatchesFlow',
    inputSchema: SuggestInvestorFundraiserMatchesInputSchema,
    outputSchema: SuggestInvestorFundraiserMatchesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return {
      matches: output?.matches || [],
    } as SuggestInvestorFundraiserMatchesOutput;
  }
);
