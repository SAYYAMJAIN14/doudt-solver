
"use client";

import { useState, use } from "react";
import { Header } from "@/components/header";
import { NotesInput } from "@/components/notes-input";
import { LearningPath } from "@/components/learning-path";
import { StudyTools } from "@/components/study-tools";

export default function SubjectPage({ params }: { params: { subjectName: string } }) {
  const [notes, setNotes] = useState("");
  const [testResults, setTestResults] = useState("");
  const subjectName = decodeURIComponent(use(params).subjectName);
  const capitalizedSubject = subjectName.charAt(0).toUpperCase() + subjectName.slice(1);

  return (
    <div className="flex min-h-screen flex-col bg-background font-body">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold font-headline">Studying {capitalizedSubject}</h1>
            <p className="text-muted-foreground mt-2">Use the tools below to master this subject.</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-2 flex flex-col gap-8">
            <NotesInput value={notes} onChange={setNotes} subject={capitalizedSubject} />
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
