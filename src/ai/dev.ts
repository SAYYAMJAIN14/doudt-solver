import { config } from 'dotenv';
config();

import '@/ai/flows/suggest-next-study-topic.ts';
import '@/ai/flows/generate-flashcards-from-notes.ts';
import '@/ai/flows/generate-mcqs-from-notes.ts';
import '@/ai/flows/summarize-uploaded-notes.ts';
import '@/ai/flows/answer-questions-with-ai-chatbot.ts';