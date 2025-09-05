'use server';

/**
 * @fileOverview AI-powered study topic suggestion flow.
 *
 * - suggestNextStudyTopic - A function that suggests the next study topic based on notes and test results.
 * - SuggestNextStudyTopicInput - The input type for the suggestNextStudyTopic function.
 * - SuggestNextStudyTopicOutput - The return type for the suggestNextStudyTopic function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestNextStudyTopicInputSchema = z.object({
  notes: z
    .string()
    .describe('The student\'s notes on various subjects.'),
  testResults: z
    .string()
    .describe('The student\'s test results for different subjects.'),
});
export type SuggestNextStudyTopicInput = z.infer<typeof SuggestNextStudyTopicInputSchema>;

const SuggestNextStudyTopicOutputSchema = z.object({
  suggestedTopic: z
    .string()
    .describe('The topic the student should study next.'),
  reasoning: z
    .string()
    .describe('The AI\'s reasoning for suggesting this topic.'),
});
export type SuggestNextStudyTopicOutput = z.infer<typeof SuggestNextStudyTopicOutputSchema>;

export async function suggestNextStudyTopic(
  input: SuggestNextStudyTopicInput
): Promise<SuggestNextStudyTopicOutput> {
  return suggestNextStudyTopicFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestNextStudyTopicPrompt',
  input: {
    schema: SuggestNextStudyTopicInputSchema,
  },
  output: {
    schema: SuggestNextStudyTopicOutputSchema,
  },
  prompt: `You are an AI study assistant that suggests the next topic a student should study.

  Based on the student's notes and test results, determine which subject area needs the most improvement and suggest that as the next topic to study.

  Notes: {{{notes}}}
  Test Results: {{{testResults}}}

  Be sure to include the reasoning for the suggestion.
  `,
});

const suggestNextStudyTopicFlow = ai.defineFlow(
  {
    name: 'suggestNextStudyTopicFlow',
    inputSchema: SuggestNextStudyTopicInputSchema,
    outputSchema: SuggestNextStudyTopicOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
