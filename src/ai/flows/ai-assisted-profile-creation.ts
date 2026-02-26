'use server';
/**
 * @fileOverview An AI assistant that helps new contributors craft engaging and descriptive bio summaries or project descriptions.
 *
 * - aiAssistedProfileCreation - A function that handles the AI-assisted profile creation process.
 * - AiAssistedProfileCreationInput - The input type for the aiAssistedProfileCreation function.
 * - AiAssistedProfileCreationOutput - The return type for the aiAssistedProfileCreation function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiAssistedProfileCreationInputSchema = z.object({
  rawText: z.string().describe('The initial draft of the bio summary or project description.'),
  keywords: z
    .array(z.string())
    .optional()
    .describe('Optional keywords to be included in the refined text.'),
  tone: z
    .string()
    .optional()
    .describe(
      'Optional desired tone for the output (e.g., professional, enthusiastic, concise, informal).'
    ),
});
export type AiAssistedProfileCreationInput = z.infer<typeof AiAssistedProfileCreationInputSchema>;

const AiAssistedProfileCreationOutputSchema = z.object({
  generatedText: z.string().describe('The AI-generated and refined bio summary or project description.'),
});
export type AiAssistedProfileCreationOutput = z.infer<typeof AiAssistedProfileCreationOutputSchema>;

export async function aiAssistedProfileCreation(
  input: AiAssistedProfileCreationInput
): Promise<AiAssistedProfileCreationOutput> {
  return aiAssistedProfileCreationFlow(input);
}

const aiAssistedProfileCreationPrompt = ai.definePrompt({
  name: 'aiAssistedProfileCreationPrompt',
  input: { schema: AiAssistedProfileCreationInputSchema },
  output: { schema: AiAssistedProfileCreationOutputSchema },
  prompt: `You are an AI assistant specialized in crafting engaging and descriptive professional bios and project descriptions.
Your goal is to take the provided raw text and refine it, making it more compelling, clear, and professional. Focus on highlighting key achievements, skills, or project impacts.

Raw Text: {{{rawText}}}

{{#if keywords}}
Keywords to include (if relevant): {{#each keywords}}- {{{this}}}{{/each}}
{{/if}}

{{#if tone}}
Desired Tone: {{{tone}}}
{{else}}
Desired Tone: Professional, enthusiastic, and concise.
{{/if}}

Refine the raw text into an engaging summary based on the instructions above. Ensure the output is well-structured and easy to read. Only output the refined text, nothing else.`,
});

const aiAssistedProfileCreationFlow = ai.defineFlow(
  {
    name: 'aiAssistedProfileCreationFlow',
    inputSchema: AiAssistedProfileCreationInputSchema,
    outputSchema: AiAssistedProfileCreationOutputSchema,
  },
  async (input) => {
    const { output } = await aiAssistedProfileCreationPrompt(input);
    return output!;
  }
);
