"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { NotesInput } from "@/components/notes-input";
import { LearningPath } from "@/components/learning-path";
import { StudyTools } from "@/components/study-tools";

export default function Home() {
  const [notes, setNotes] = useState("");
  const [testResults, setTestResults] = useState("");

  return (
    <div className="flex min-h-screen flex-col bg-background font-body">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <NotesInput value={notes} onChange={setNotes} />
            <LearningPath notes={notes} testResults={testResults} onTestResultsChange={setTestResults} />
          </div>
          <div className="lg:col-span-3">
            <StudyTools notes={notes} />
          </div>
        </div>
      </main>
    </div>
  );
}
