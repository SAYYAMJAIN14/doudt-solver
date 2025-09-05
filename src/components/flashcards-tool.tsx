"use client";

import { generateFlashcards } from "@/ai/flows/generate-flashcards-from-notes";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, RotateCw } from "lucide-react";
import { useState } from "react";
import { Alert, AlertDescription } from "./ui/alert";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "./ui/carousel";

type Flashcard = {
  front: string;
  back: string;
};

export function FlashcardsTool({ notes }: { notes: string }) {
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!notes) {
      setError("Please provide some notes to generate flashcards.");
      return;
    }
    setLoading(true);
    setError(null);
    setFlashcards([]);
    try {
      const result = await generateFlashcards({ notes });
      setFlashcards(result.flashcards);
    } catch (e) {
      setError("Failed to generate flashcards. Please try again.");
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <Card className="min-h-[500px] md:h-auto lg:h-[734px] flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline">Flashcard Generation</CardTitle>
        <CardDescription>Create interactive flashcards from your notes.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between space-y-4">
        <Button onClick={handleGenerate} disabled={loading || !notes} className="w-full">
          {loading ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
          ) : (
            "Generate Flashcards"
          )}
        </Button>
        
        <div className="flex-1 flex items-center justify-center">
            {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
            
            {loading && <Loader2 className="h-8 w-8 animate-spin text-primary" />}

            {flashcards.length > 0 && !loading && (
            <Carousel className="w-full max-w-sm sm:max-w-md mx-auto">
                <CarouselContent>
                {flashcards.map((card, index) => (
                    <CarouselItem key={index}>
                    <FlashcardItem front={card.front} back={card.back} />
                    </CarouselItem>
                ))}
                </CarouselContent>
                <CarouselPrevious />
                <CarouselNext />
            </Carousel>
            )}
            {!flashcards.length && !loading && !error && (
                <div className="flex items-center justify-center h-96 rounded-md border border-dashed text-center p-4">
                    <p className="text-muted-foreground">Your interactive flashcards will appear here.</p>
                </div>
            )}
        </div>
      </CardContent>
    </Card>
  );
}

function FlashcardItem({ front, back }: Flashcard) {
  const [isFlipped, setIsFlipped] = useState(false);
  return (
    <div className="p-1 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)} style={{ perspective: '1000px' }}>
      <div
        className="relative h-80 w-full rounded-lg shadow-lg transition-transform duration-700"
        style={{ transformStyle: 'preserve-3d', transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        <div className="absolute flex h-full w-full items-center justify-center rounded-lg bg-card p-6 text-center border" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}>
          <div>
            <p className="text-lg font-semibold">{front}</p>
            <p className="absolute bottom-4 left-0 right-0 text-xs text-muted-foreground">Click to flip</p>
          </div>
          <RotateCw className="absolute top-4 right-4 h-5 w-5 text-muted-foreground"/>
        </div>
        <div className="absolute flex h-full w-full items-center justify-center rounded-lg bg-card p-6 text-center border" style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <div>
            <p className="text-md">{back}</p>
            <p className="absolute bottom-4 left-0 right-0 text-xs text-muted-foreground">Click to flip</p>
          </div>
          <RotateCw className="absolute top-4 right-4 h-5 w-5 text-muted-foreground"/>
        </div>
      </div>
    </div>
  );
}
