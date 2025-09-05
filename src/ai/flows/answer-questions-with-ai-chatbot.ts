'use server';
/**
 * @fileOverview An AI chatbot that answers questions about study material.
 *
 * - answerQuestionsWithAIChatbot - A function that answers questions about study material.
 * - AnswerQuestionsWithAIChatbotInput - The input type for the answerQuestionsWithAIChatbot function.
 * - AnswerQuestionsWithAIChatbotOutput - The return type for the answerQuestionsWithAIChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionsWithAIChatbotInputSchema = z.object({
  question: z.string().describe('The question to ask the AI chatbot.'),
  notes: z.string().describe('The notes to use as context for answering the question.'),
});
export type AnswerQuestionsWithAIChatbotInput = z.infer<typeof AnswerQuestionsWithAIChatbotInputSchema>;

const AnswerQuestionsWithAIChatbotOutputSchema = z.object({
  answer: z.string().describe('The answer to the question.'),
});
export type AnswerQuestionsWithAIChatbotOutput = z.infer<typeof AnswerQuestionsWithAIChatbotOutputSchema>;

export async function answerQuestionsWithAIChatbot(input: AnswerQuestionsWithAIChatbotInput): Promise<AnswerQuestionsWithAIChatbotOutput> {
  return answerQuestionsWithAIChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQuestionsWithAIChatbotPrompt',
  input: {schema: AnswerQuestionsWithAIChatbotInputSchema},
  output: {schema: AnswerQuestionsWithAIChatbotOutputSchema},
  prompt: `You are a helpful AI chatbot that answers questions about study material.

  Use the following notes as context for answering the question:
  {{notes}}

  Question: {{question}}
  Answer: `,
});

const answerQuestionsWithAIChatbotFlow = ai.defineFlow(
  {
    name: 'answerQuestionsWithAIChatbotFlow',
    inputSchema: AnswerQuestionsWithAIChatbotInputSchema,
    outputSchema: AnswerQuestionsWithAIChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
