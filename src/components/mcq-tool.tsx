"use client";

import { generateMCQs } from "@/ai/flows/generate-mcqs-from-notes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Label } from "./ui/label";
import { cn } from "@/lib/utils";
import { ScrollArea } from "./ui/scroll-area";

type Mcq = {
  question: string;
  options: string[];
  answer: string;
};

export function McqTool({ notes }: { notes: string }) {
  const [mcqs, setMcqs] = useState<Mcq[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleGenerate = async () => {
    if (!notes) {
      setError("Please provide some notes to generate a test.");
      return;
    }
    setLoading(true);
    setError(null);
    setMcqs([]);
    setUserAnswers({});
    setSubmitted(false);
    try {
      const result = await generateMCQs({ notes, numQuestions: 5 });
      setMcqs(result.mcqs);
    } catch (e) {
      setError("Failed to generate test. Please try again.");
      console.error(e);
    }
    setLoading(false);
  };
  
  const handleAnswerChange = (qIndex: number, value: string) => {
    setUserAnswers(prev => ({...prev, [qIndex]: value}));
  }

  const handleSubmit = () => {
    setSubmitted(true);
  }
  
  const getScore = () => {
      return mcqs.reduce((score, mcq, index) => {
          return score + (userAnswers[index] === mcq.answer ? 1 : 0);
      }, 0);
  }

  return (
    <Card className="min-h-[500px] md:h-auto lg:h-[734px] flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Practice Test</CardTitle>
        <CardDescription>Test your knowledge with multiple-choice questions.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col space-y-4">
        <Button onClick={handleGenerate} disabled={loading || !notes} className="w-full">
          {loading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
          ) : (
            "Generate 5-Question Test"
          )}
        </Button>
        {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
        
        {mcqs.length > 0 && (
          <ScrollArea className="flex-1">
            <div className="space-y-6 pr-4">
              {submitted && (
                  <Alert variant={getScore() / mcqs.length >= 0.7 ? "default" : "destructive"} className="bg-accent/30">
                      <AlertTitle>Test Complete!</AlertTitle>
                      <AlertDescription>You scored {getScore()} out of {mcqs.length}.</AlertDescription>
                  </Alert>
              )}

              {mcqs.map((mcq, qIndex) => (
                <div key={qIndex} className="space-y-3 rounded-md border p-4">
                  <p className="font-semibold">{qIndex + 1}. {mcq.question}</p>
                  <RadioGroup onValueChange={(value) => handleAnswerChange(qIndex, value)} disabled={submitted} value={userAnswers[qIndex]}>
                    {mcq.options.map((option, oIndex) => {
                      const isSelected = userAnswers[qIndex] === option;
                      const isCorrect = mcq.answer === option;
                      return (
                          <div key={oIndex} className={cn("flex items-center space-x-2 rounded-md p-2 transition-colors",
                              submitted && isCorrect && "bg-green-100 dark:bg-green-900/30",
                              submitted && isSelected && !isCorrect && "bg-red-100 dark:bg-red-900/30"
                          )}>
                              <RadioGroupItem value={option} id={`q${qIndex}o${oIndex}`} />
                              <Label htmlFor={`q${qIndex}o${oIndex}`} className="flex-1 cursor-pointer">{option}</Label>
                              {submitted && isCorrect && <CheckCircle className="h-5 w-5 text-green-600" />}
                              {submitted && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-600" />}
                          </div>
                      )
                    })}
                  </RadioGroup>
                </div>
              ))}
              {!submitted && Object.keys(userAnswers).length === mcqs.length && (
                <Button onClick={handleSubmit} className="w-full">Submit Test</Button>
              )}
            </div>
          </ScrollArea>
        )}

        {!mcqs.length && !loading && (
            <div className="flex items-center justify-center h-96 rounded-md border border-dashed text-center p-4">
                <p className="text-muted-foreground">Your practice test will appear here.</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
