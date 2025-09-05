"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SummaryTool } from "./summary-tool";
import { FlashcardsTool } from "./flashcards-tool";
import { McqTool } from "./mcq-tool";
import { ChatbotTool } from "./chatbot-tool";
import { BookOpen, BrainCircuit, Bot, ListChecks } from 'lucide-react';

type StudyToolsProps = {
  notes: string;
};

export function StudyTools({ notes }: StudyToolsProps) {
  return (
    <Tabs defaultValue="summary" className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
        <TabsTrigger value="summary" className="py-2 gap-2"><BookOpen className="h-4 w-4"/>Summary</TabsTrigger>
        <TabsTrigger value="flashcards" className="py-2 gap-2"><BrainCircuit className="h-4 w-4"/>Flashcards</TabsTrigger>
        <TabsTrigger value="mcq" className="py-2 gap-2"><ListChecks className="h-4 w-4"/>Practice Test</TabsTrigger>
        <TabsTrigger value="chatbot" className="py-2 gap-2"><Bot className="h-4 w-4"/>AI Tutor</TabsTrigger>
      </TabsList>
      <TabsContent value="summary" className="mt-4">
        <SummaryTool notes={notes} />
      </TabsContent>
      <TabsContent value="flashcards" className="mt-4">
        <FlashcardsTool notes={notes} />
      </TabsContent>
      <TabsContent value="mcq" className="mt-4">
        <McqTool notes={notes} />
      </TabsContent>
      <TabsContent value="chatbot" className="mt-4">
        <ChatbotTool notes={notes} />
      </TabsContent>
    </Tabs>
  );
}
