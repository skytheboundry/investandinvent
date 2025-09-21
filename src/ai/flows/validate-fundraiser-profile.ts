//Validate fundraiser profile against KYC standards using generative AI.

'use server';

/**
 * @fileOverview A fundraiser profile validator AI agent.
 *
 * - validateFundraiserProfile - A function that validates a fundraiser profile.
 * - ValidateFundraiserProfileInput - The input type for the validateFundraiserProfile function.
 * - ValidateFundraiserProfileOutput - The return type for the validateFundraiserProfile function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateFundraiserProfileInputSchema = z.object({
  profileData: z
    .string()
    .describe("Fundraiser's profile data, including personal information, project details, and investment interests."),
});
export type ValidateFundraiserProfileInput = z.infer<typeof ValidateFundraiserProfileInputSchema>;

const ValidateFundraiserProfileOutputSchema = z.object({
  isProfileValid: z.boolean().describe('Whether the profile is valid according to KYC standards.'),
  validationFeedback: z.string().describe('Feedback on the profile validation, including reasons for invalidity or suggestions for improvement.'),
});
export type ValidateFundraiserProfileOutput = z.infer<typeof ValidateFundraiserProfileOutputSchema>;

export async function validateFundraiserProfile(input: ValidateFundraiserProfileInput): Promise<ValidateFundraiserProfileOutput> {
  return validateFundraiserProfileFlow(input);
}

const validateFundraiserProfilePrompt = ai.definePrompt({
  name: 'validateFundraiserProfilePrompt',
  input: {schema: ValidateFundraiserProfileInputSchema},
  output: {schema: ValidateFundraiserProfileOutputSchema},
  prompt: `You are an AI agent specialized in validating fundraiser profiles against KYC (Know Your Customer) standards.

  Analyze the provided profile data to determine if it meets the necessary compliance requirements. Provide a clear and concise validation feedback.

  Profile Data: {{{profileData}}}

  Determine if the profile is valid and provide detailed feedback. Focus on potential compliance issues.
  `, 
});

const validateFundraiserProfileFlow = ai.defineFlow(
  {
    name: 'validateFundraiserProfileFlow',
    inputSchema: ValidateFundraiserProfileInputSchema,
    outputSchema: ValidateFundraiserProfileOutputSchema,
  },
  async input => {
    const {output} = await validateFundraiserProfilePrompt(input);
    return output!;
  }
);
