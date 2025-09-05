'use server';
/**
 * @fileOverview Generates multiple-choice questions (MCQs) from notes using AI.
 *
 * - generateMCQs - A function that generates MCQs from notes.
 * - GenerateMCQsInput - The input type for the generateMCQs function.
 * - GenerateMCQsOutput - The return type for the generateMCQs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMCQsInputSchema = z.object({
  notes: z.string().describe('The notes to generate MCQs from.'),
  numQuestions: z.number().default(5).describe('The number of MCQs to generate.'),
});
export type GenerateMCQsInput = z.infer<typeof GenerateMCQsInputSchema>;

const GenerateMCQsOutputSchema = z.object({
  mcqs: z.array(
    z.object({
      question: z.string().describe('The multiple choice question.'),
      options: z.array(z.string()).describe('The options for the multiple choice question.'),
      answer: z.string().describe('The correct answer to the question.'),
    })
  ).describe('The generated multiple choice questions.'),
});
export type GenerateMCQsOutput = z.infer<typeof GenerateMCQsOutputSchema>;

export async function generateMCQs(input: GenerateMCQsInput): Promise<GenerateMCQsOutput> {
  return generateMCQsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMCQsPrompt',
  input: {schema: GenerateMCQsInputSchema},
  output: {schema: GenerateMCQsOutputSchema},
  prompt: `You are an expert at generating multiple choice questions from notes.

  Generate {{{numQuestions}}} multiple choice questions from the following notes:

  Notes: {{{notes}}}

  Each question should have 4 options, and a correct answer.
  The answer should be one of the options.
  The output should be a JSON array of questions, where each question has a question, options, and answer field.
  The options field should be an array of strings.
  The answer field should be a string.
  `,
});

const generateMCQsFlow = ai.defineFlow(
  {
    name: 'generateMCQsFlow',
    inputSchema: GenerateMCQsInputSchema,
    outputSchema: GenerateMCQsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
