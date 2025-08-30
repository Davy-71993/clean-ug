'use server';

/**
 * @fileOverview A contact form validation AI agent.
 *
 * - validateContactForm - A function that handles the contact form validation process.
 * - ValidateContactFormInput - The input type for the validateContactForm function.
 * - ValidateContactFormOutput - The return type for the validateContactForm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ValidateContactFormInputSchema = z.object({
  name: z.string().describe('The name of the user.'),
  email: z.string().email().describe('The email address of the user.'),
  message: z.string().describe('The message from the user.'),
  location: z.string().describe('The location of the issue.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "A photo of the issue, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ValidateContactFormInput = z.infer<typeof ValidateContactFormInputSchema>;

const ValidateContactFormOutputSchema = z.object({
  isValid: z.boolean().describe('Whether the form is valid or not.'),
  errors: z
    .array(z.string())
    .describe('A list of validation errors, if any.')
    .optional(),
});
export type ValidateContactFormOutput = z.infer<typeof ValidateContactFormOutputSchema>;

export async function validateContactForm(input: ValidateContactFormInput): Promise<ValidateContactFormOutput> {
  return validateContactFormFlow(input);
}

const validateContactFormPrompt = ai.definePrompt({
  name: 'validateContactFormPrompt',
  input: {schema: ValidateContactFormInputSchema},
  output: {schema: ValidateContactFormOutputSchema},
  prompt: `You are a contact form validation expert. Given the following information from a user, determine if the form is valid and list the errors if there are any.

Name: {{{name}}}
Email: {{{email}}}
Message: {{{message}}}
Location: {{{location}}}
{{#if photoDataUri}}
Photo: {{media url=photoDataUri}}
{{/if}}

Consider these rules:
- Name must not be empty.
- Email must be a valid email address.
- Message must not be empty.
- Location must not be empty.

Return a JSON object with the field \"isValid\" (true or false) and the \"errors\" array (if isValid is false).  If there are no errors, the \"errors\" field should not be present.
`,
});

const validateContactFormFlow = ai.defineFlow(
  {
    name: 'validateContactFormFlow',
    inputSchema: ValidateContactFormInputSchema,
    outputSchema: ValidateContactFormOutputSchema,
  },
  async input => {
    const {output} = await validateContactFormPrompt(input);
    return output!;
  }
);
