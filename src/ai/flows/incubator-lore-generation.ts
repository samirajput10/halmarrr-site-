'use server';
/**
 * @fileOverview This file contains the Genkit flow for generating lore and backstory for a digital egg.
 *
 * - incubatorLoreGeneration - A function that generates unique lore and backstory for a digital egg based on user-provided themes or keywords.
 * - IncubatorLoreGenerationInput - The input type for the incubatorLoreGeneration function.
 * - IncubatorLoreGenerationOutput - The return type for the incubatorLoreGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IncubatorLoreGenerationInputSchema = z.object({
  themeOrKeywords: z
    .string()
    .describe(
      'A theme or keywords to guide the generation of the digital egg\'s lore and backstory.'
    ),
});
export type IncubatorLoreGenerationInput = z.infer<
  typeof IncubatorLoreGenerationInputSchema
>;

const IncubatorLoreGenerationOutputSchema = z.object({
  name: z.string().describe('A unique name for the digital egg.'),
  backstory: z
    .string()
    .describe(
      'An engaging narrative detailing the origin and past of the digital egg.'
    ),
  traits: z
    .array(z.string())
    .describe(
      'A list of unique characteristics, abilities, or lore elements associated with the digital egg.'
    ),
});
export type IncubatorLoreGenerationOutput = z.infer<
  typeof IncubatorLoreGenerationOutputSchema
>;

export async function incubatorLoreGeneration(
  input: IncubatorLoreGenerationInput
): Promise<IncubatorLoreGenerationOutput> {
  return incubatorLoreGenerationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'incubatorLoreGenerationPrompt',
  input: {schema: IncubatorLoreGenerationInputSchema},
  output: {schema: IncubatorLoreGenerationOutputSchema},
  prompt: `You are an AI specializing in crafting compelling lore and backstories for digital collectibles. Your task is to generate a unique name, an engaging backstory, and a list of distinctive traits for a digital egg, based on the provided theme or keywords.\n\nThe output should be in JSON format, strictly adhering to the following structure and descriptions:\n\n{{jsonSchema output.schema}}\n\nTheme/Keywords: {{{themeOrKeywords}}}\n\nPlease be creative and make the lore feel alive and personalized. Focus on originality and coherence.`,
});

const incubatorLoreGenerationFlow = ai.defineFlow(
  {
    name: 'incubatorLoreGenerationFlow',
    inputSchema: IncubatorLoreGenerationInputSchema,
    outputSchema: IncubatorLoreGenerationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
