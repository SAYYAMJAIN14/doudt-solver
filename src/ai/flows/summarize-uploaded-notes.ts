// SummarizeUploadedNotes.ts
'use server';

/**
 * @fileOverview Summarizes uploaded notes using AI.
 *
 * - summarizeNotes - A function that summarizes uploaded notes.
 * - SummarizeNotesInput - The input type for the summarizeNotes function.
 * - SummarizeNotesOutput - The return type for the summarizeNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeNotesInputSchema = z.object({
  notes: z
    .string()
    .describe("The class notes to summarize.  Must be text."),
});
export type SummarizeNotesInput = z.infer<typeof SummarizeNotesInputSchema>;

const SummarizeNotesOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the notes.'),
  progress: z.string().describe('Progress of the summarization task')
});
export type SummarizeNotesOutput = z.infer<typeof SummarizeNotesOutputSchema>;

export async function summarizeNotes(input: SummarizeNotesInput): Promise<SummarizeNotesOutput> {
  return summarizeNotesFlow(input);
}

const summarizeNotesPrompt = ai.definePrompt({
  name: 'summarizeNotesPrompt',
  input: {schema: SummarizeNotesInputSchema},
  output: {schema: SummarizeNotesOutputSchema},
  prompt: `You are an AI assistant that summarizes notes for students.

  Summarize the following notes in a concise and easy-to-understand manner.

  Notes: {{{notes}}}
  \n\n  Summary:`, 
});

const summarizeNotesFlow = ai.defineFlow(
  {
    name: 'summarizeNotesFlow',
    inputSchema: SummarizeNotesInputSchema,
    outputSchema: SummarizeNotesOutputSchema,
  },
  async input => {
    const {output} = await summarizeNotesPrompt(input);
    return {
      ...output,
      progress: 'Generated a concise summary of the uploaded notes.',
    } as SummarizeNotesOutput;
  }
);
