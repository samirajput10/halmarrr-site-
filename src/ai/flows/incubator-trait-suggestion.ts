'use server';
/**
 * @fileOverview A GenAI tool for suggesting visual traits for a digital egg based on lore or user preferences.
 *
 * - incubatorTraitSuggestion - A function that handles the trait suggestion process.
 * - IncubatorTraitSuggestionInput - The input type for the incubatorTraitSuggestion function.
 * - IncubatorTraitSuggestionOutput - The return type for the incubatorTraitSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IncubatorTraitSuggestionInputSchema = z.object({
  lore: z
    .string()
    .optional()
    .describe('Optional lore or backstory for the digital egg.'),
  preferences: z
    .array(z.string())
    .optional()
    .describe('Optional user preferences or themes for the traits.'),
});
export type IncubatorTraitSuggestionInput = z.infer<
  typeof IncubatorTraitSuggestionInputSchema
>;

const IncubatorTraitSuggestionOutputSchema = z.object({
  suggestedTraits: z
    .array(z.string())
    .describe('An array of suggested visual traits for the digital egg.'),
});
export type IncubatorTraitSuggestionOutput = z.infer<
  typeof IncubatorTraitSuggestionOutputSchema
>;

export async function incubatorTraitSuggestion(
  input: IncubatorTraitSuggestionInput
): Promise<IncubatorTraitSuggestionOutput> {
  return incubatorTraitSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'incubatorTraitSuggestionPrompt',
  input: {schema: IncubatorTraitSuggestionInputSchema},
  output: {schema: IncubatorTraitSuggestionOutputSchema},
  prompt: `You are an AI assistant specialized in generating creative visual traits for digital eggs or collectibles. Your task is to suggest descriptive visual traits based on the provided lore or user preferences.

Generate 3-5 distinct and imaginative visual traits.

${'{{#if lore}}'}
Here is some lore for the egg: {{{lore}}}
${'{{/if}}'}

${'{{#if preferences}}'}
Here are the user's preferences: {{{preferences}}}
${'{{/if}}'}

Examples of traits include: 'cracked magma shell', 'luminescent glow', 'feathered crest', 'crystalline scales', 'smoky aura'.

Suggest visual traits for the digital egg, ensuring they are unique and descriptive.`,
});

const incubatorTraitSuggestionFlow = ai.defineFlow(
  {
    name: 'incubatorTraitSuggestionFlow',
    inputSchema: IncubatorTraitSuggestionInputSchema,
    outputSchema: IncubatorTraitSuggestionOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
