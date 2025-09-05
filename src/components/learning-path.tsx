"use client";

import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { suggestNextStudyTopic, type SuggestNextStudyTopicOutput } from "@/ai/flows/suggest-next-study-topic";
import { Lightbulb, Loader2 } from "lucide-react";

type LearningPathProps = {
  notes: string;
  testResults: string;
  onTestResultsChange: (value: string) => void;
};

export function LearningPath({ notes, testResults, onTestResultsChange }: LearningPathProps) {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<SuggestNextStudyTopicOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSuggest = async () => {
    if (!notes && !testResults) {
      setError("Please provide your notes or test results to get a suggestion.");
      return;
    }
    setLoading(true);
    setError(null);
    setSuggestion(null);
    try {
      const result = await suggestNextStudyTopic({ notes, testResults });
      setSuggestion(result);
    } catch (e) {
      setError("Failed to generate suggestion. Please try again.");
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Lightbulb className="h-5 w-5 text-primary" />
          Adaptive Learning Path
        </CardTitle>
        <CardDescription>
          Get AI-powered suggestions on what to focus on next.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Briefly describe your recent test results or areas of difficulty (e.g., 'Scored 65% on the Biology midterm, struggled with cellular respiration questions')."
          className="h-32 text-base"
          value={testResults}
          onChange={(e) => onTestResultsChange(e.target.value)}
        />
        <Button onClick={handleSuggest} disabled={loading} className="w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Suggest Next Topic"
          )}
        </Button>
        {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
        {suggestion && (
          <Alert className="border-accent bg-accent/20">
            <Lightbulb className="h-4 w-4 text-accent-foreground" />
            <AlertTitle className="text-accent-foreground">Next up: {suggestion.suggestedTopic}</AlertTitle>
            <AlertDescription className="text-accent-foreground/80">{suggestion.reasoning}</AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
