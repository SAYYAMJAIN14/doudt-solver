"use client";

import { summarizeNotes } from "@/ai/flows/summarize-uploaded-notes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Alert, AlertDescription } from "./ui/alert";

export function SummaryTool({ notes }: { notes: string }) {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateSummary = async () => {
    if (!notes) {
      setError("Please provide some notes to summarize.");
      return;
    }
    setLoading(true);
    setError(null);
    setSummary("");
    try {
      const result = await summarizeNotes({ notes });
      setSummary(result.summary);
    } catch (e) {
      setError("Failed to generate summary. Please try again.");
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <Card className="min-h-[500px] md:h-auto lg:h-[734px] flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Note Summarization</CardTitle>
        <CardDescription>
          Get a concise summary of your notes.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col space-y-4">
        <Button onClick={handleGenerateSummary} disabled={loading || !notes} className="w-full">
          {loading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
          ) : (
            "Generate Summary"
          )}
        </Button>
        <div className="flex-1">
          {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
          {summary && !loading && (
            <ScrollArea className="h-full max-h-[550px] w-full rounded-md border p-4">
              <p className="text-sm whitespace-pre-wrap">{summary}</p>
            </ScrollArea>
          )}
          {loading && (
            <div className="flex items-center justify-center h-full rounded-md border border-dashed">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {!summary && !loading && !error && (
              <div className="flex items-center justify-center h-full rounded-md border border-dashed text-center p-4">
                  <p className="text-muted-foreground">Your generated summary will appear here.</p>
              </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
