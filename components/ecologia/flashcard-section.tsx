"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  RotateCcw, 
  Check, 
  X, 
  ChevronLeft, 
  ChevronRight,
  Shuffle,
  Eye
} from "lucide-react";
import { flashcards } from "@/lib/ecologia-data";
import type { AppProgress } from "@/app/page";
import { cn } from "@/lib/utils";

interface FlashcardSectionProps {
  progress: AppProgress;
  updateProgress: (updates: Partial<AppProgress>) => void;
}

export function FlashcardSection({ progress, updateProgress }: FlashcardSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewedCards, setReviewedCards] = useState<Set<number>>(new Set());
  const [correctCards, setCorrectCards] = useState<Set<number>>(new Set());
  const [shuffledCards, setShuffledCards] = useState(flashcards);

  useEffect(() => {
    updateProgress({ flashcardsReviewed: reviewedCards.size });
  }, [reviewedCards, updateProgress]);

  const currentCard = shuffledCards[currentIndex];
  const progressPercent = Math.round((reviewedCards.size / flashcards.length) * 100);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleAnswer = (correct: boolean) => {
    setReviewedCards((prev) => new Set([...prev, currentCard.id]));
    if (correct) {
      setCorrectCards((prev) => new Set([...prev, currentCard.id]));
    }
    
    // Auto advance after a short delay
    setTimeout(() => {
      if (currentIndex < shuffledCards.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setIsFlipped(false);
      }
    }, 300);
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < shuffledCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handleShuffle = () => {
    const shuffled = [...flashcards].sort(() => Math.random() - 0.5);
    setShuffledCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleReset = () => {
    setReviewedCards(new Set());
    setCorrectCards(new Set());
    setCurrentIndex(0);
    setIsFlipped(false);
    setShuffledCards(flashcards);
  };

  return (
    <div className="min-h-screen pb-24 flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border/50 px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-lg">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              Flashcards
            </h1>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleShuffle}
                className="h-8 w-8"
              >
                <Shuffle className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleReset}
                className="h-8 w-8"
              >
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Progress value={progressPercent} className="h-2 flex-1 bg-secondary" />
            <span className="text-sm font-medium text-muted-foreground">
              {reviewedCards.size}/{flashcards.length}
            </span>
          </div>
          {reviewedCards.size > 0 && (
            <div className="mt-2 flex items-center gap-4 text-xs">
              <span className="text-success">
                Acertos: {correctCards.size}
              </span>
              <span className="text-destructive">
                Erros: {reviewedCards.size - correctCards.size}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Flashcard */}
      <div className="flex-1 flex items-center justify-center px-4 py-6 sm:px-6">
        <div className="w-full max-w-lg">
          {/* Card Counter */}
          <div className="text-center mb-4">
            <span className="text-sm text-muted-foreground">
              Cartao {currentIndex + 1} de {shuffledCards.length}
            </span>
            <span className="mx-2 text-muted-foreground/50">|</span>
            <span className="text-xs text-muted-foreground capitalize">
              {currentCard.category}
            </span>
          </div>

          {/* Flip Card */}
          <div 
            className="perspective-1000 cursor-pointer"
            onClick={handleFlip}
          >
            <div 
              className={cn(
                "relative w-full aspect-[4/3] transition-transform duration-500 transform-style-preserve-3d",
                isFlipped && "rotate-y-180"
              )}
              style={{
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* Front */}
              <Card 
                className={cn(
                  "absolute inset-0 flex flex-col items-center justify-center p-6 bg-card border-2 border-primary/30 backface-hidden",
                )}
                style={{ backfaceVisibility: "hidden" }}
              >
                <span className="text-xs text-primary mb-4 font-medium">PERGUNTA</span>
                <p className="text-xl font-semibold text-center text-foreground leading-relaxed">
                  {currentCard.front}
                </p>
                <div className="absolute bottom-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <Eye className="h-3 w-3" />
                  Toque para ver a resposta
                </div>
              </Card>

              {/* Back */}
              <Card 
                className={cn(
                  "absolute inset-0 flex flex-col items-center justify-center p-6 bg-primary/10 border-2 border-primary",
                )}
                style={{ 
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)"
                }}
              >
                <span className="text-xs text-primary mb-4 font-medium">RESPOSTA</span>
                <p className="text-xl font-semibold text-center text-foreground leading-relaxed">
                  {currentCard.back}
                </p>
              </Card>
            </div>
          </div>

          {/* Answer Buttons */}
          <div className={cn(
            "mt-6 flex items-center justify-center gap-4 transition-opacity duration-300",
            isFlipped ? "opacity-100" : "opacity-0 pointer-events-none"
          )}>
            <Button
              variant="outline"
              size="lg"
              onClick={() => handleAnswer(false)}
              className="gap-2 border-destructive/50 text-destructive hover:bg-destructive/10 hover:text-destructive px-8"
            >
              <X className="h-5 w-5" />
              Errei
            </Button>
            <Button
              size="lg"
              onClick={() => handleAnswer(true)}
              className="gap-2 bg-success text-success-foreground hover:bg-success/90 px-8"
            >
              <Check className="h-5 w-5" />
              Acertei
            </Button>
          </div>

          {/* Navigation */}
          <div className="mt-6 flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Anterior
            </Button>
            <Button
              variant="ghost"
              onClick={handleNext}
              disabled={currentIndex === shuffledCards.length - 1}
              className="gap-2"
            >
              Proximo
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
