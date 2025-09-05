
"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { textbooks, standards, subjects } from "@/lib/textbooks";
import { Book, Library } from "lucide-react";

export default function TextbooksPage() {
  const [selectedStandard, setSelectedStandard] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const filteredTextbook = textbooks.find(
    (tb) => tb.standard === selectedStandard && tb.subject === selectedSubject
  );

  return (
    <div className="flex min-h-screen flex-col bg-background font-body">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-6 lg:p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold font-headline flex items-center justify-center gap-3">
            <Library className="h-10 w-10" />
            Maharashtra Board Textbooks
          </h1>
          <p className="text-muted-foreground mt-2">Select a standard and subject to view the textbook index.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-1 flex flex-col gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label htmlFor="standard-select" className="text-sm font-medium">Standard</label>
                  <Select onValueChange={setSelectedStandard}>
                    <SelectTrigger id="standard-select">
                      <SelectValue placeholder="Select Standard" />
                    </SelectTrigger>
                    <SelectContent>
                      {standards.map((std) => (
                        <SelectItem key={std} value={std}>
                          {std}th Standard
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label htmlFor="subject-select" className="text-sm font-medium">Subject</label>
                  <Select onValueChange={setSelectedSubject} disabled={!selectedStandard}>
                    <SelectTrigger id="subject-select">
                      <SelectValue placeholder="Select Subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects
                        .filter(subj => textbooks.some(tb => tb.standard === selectedStandard && tb.subject === subj))
                        .map((subj) => (
                          <SelectItem key={subj} value={subj}>
                            {subj}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card className="min-h-[400px]">
              <CardHeader>
                <CardTitle>Textbook Index</CardTitle>
              </CardHeader>
              <CardContent>
                {filteredTextbook ? (
                  <ul className="space-y-3">
                    {filteredTextbook.chapters.map((chapter, index) => (
                      <li key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-md">
                        <Book className="h-5 w-5 text-primary" />
                        <span className="font-medium">{index + 1}. {chapter}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground text-center min-h-[300px]">
                    <p>Please select a standard and subject to see the chapter list.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
