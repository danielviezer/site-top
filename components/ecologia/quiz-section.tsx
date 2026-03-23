"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight,
  Trophy
} from "lucide-react";
import { quizQuestions } from "@/lib/ecologia-data";
import { cn } from "@/lib/utils";

interface QuizSectionProps {
  onComplete: (score: number) => void;
}

export function QuizSection({ onComplete }: QuizSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { selected: string; correct: boolean }>>({});

  const currentQuestion = quizQuestions[currentIndex];
  const progressPercent = Math.round(((currentIndex + (hasAnswered ? 1 : 0)) / quizQuestions.length) * 100);
  const isLastQuestion = currentIndex === quizQuestions.length - 1;

  const handleSelectAnswer = (letter: string) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(letter);
    setHasAnswered(true);
    
    const isCorrect = letter === currentQuestion.correctAnswer;
    if (isCorrect) {
      setScore(score + 1);
    }
    
    setAnswers({
      ...answers,
      [currentQuestion.id]: { selected: letter, correct: isCorrect }
    });
  };

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete(score);
    } else {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setHasAnswered(false);
    }
  };

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border/50 px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>
              Quiz Simulado
            </h1>
            <div className="flex items-center gap-2 rounded-full bg-primary/20 px-3 py-1">
              <Trophy className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">{score}/{quizQuestions.length}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Progress value={progressPercent} className="h-2 flex-1 bg-secondary" />
            <span className="text-sm font-medium text-muted-foreground">
              {currentIndex + 1}/{quizQuestions.length}
            </span>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <Card className="bg-card border-border/50 p-6 mb-6">
            <span className="text-xs font-medium text-primary mb-2 block">
              Questao {currentQuestion.id}
            </span>
            <h2 className="text-lg font-semibold text-foreground leading-relaxed">
              {currentQuestion.question}
            </h2>
          </Card>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedAnswer === option.letter;
              const isCorrect = option.letter === currentQuestion.correctAnswer;
              const showCorrect = hasAnswered && isCorrect;
              const showWrong = hasAnswered && isSelected && !isCorrect;

              return (
                <button
                  key={option.letter}
                  onClick={() => handleSelectAnswer(option.letter)}
                  disabled={hasAnswered}
                  className={cn(
                    "w-full text-left rounded-xl p-4 border-2 transition-all duration-200",
                    !hasAnswered && "hover:border-primary/50 hover:bg-primary/5 active:scale-[0.98]",
                    !hasAnswered && isSelected && "border-primary bg-primary/10",
                    !hasAnswered && !isSelected && "border-border/50 bg-card/50",
                    showCorrect && "border-success bg-success/10",
                    showWrong && "border-destructive bg-destructive/10",
                    hasAnswered && !showCorrect && !showWrong && "border-border/30 bg-card/30 opacity-60"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg font-semibold text-sm transition-colors",
                      !hasAnswered && isSelected && "bg-primary text-primary-foreground",
                      !hasAnswered && !isSelected && "bg-secondary text-muted-foreground",
                      showCorrect && "bg-success text-success-foreground",
                      showWrong && "bg-destructive text-destructive-foreground",
                      hasAnswered && !showCorrect && !showWrong && "bg-secondary/50 text-muted-foreground"
                    )}>
                      {showCorrect ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : showWrong ? (
                        <XCircle className="h-5 w-5" />
                      ) : (
                        option.letter
                      )}
                    </div>
                    <span className={cn(
                      "flex-1 font-medium",
                      showCorrect && "text-success",
                      showWrong && "text-destructive",
                      hasAnswered && !showCorrect && !showWrong && "text-muted-foreground"
                    )}>
                      {option.text}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Feedback & Next */}
          {hasAnswered && (
            <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <Card className={cn(
                "p-4 border-2",
                selectedAnswer === currentQuestion.correctAnswer
                  ? "bg-success/10 border-success/30"
                  : "bg-destructive/10 border-destructive/30"
              )}>
                <div className="flex items-center gap-3">
                  {selectedAnswer === currentQuestion.correctAnswer ? (
                    <>
                      <CheckCircle2 className="h-6 w-6 text-success" />
                      <div>
                        <p className="font-semibold text-success">Correto!</p>
                        <p className="text-sm text-muted-foreground">Muito bem! Continue assim.</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-6 w-6 text-destructive" />
                      <div>
                        <p className="font-semibold text-destructive">Incorreto</p>
                        <p className="text-sm text-muted-foreground">
                          A resposta correta e: {currentQuestion.correctAnswer}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </Card>

              <Button
                size="lg"
                onClick={handleNext}
                className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isLastQuestion ? (
                  <>
                    <Trophy className="h-5 w-5" />
                    Ver Resultado
                  </>
                ) : (
                  <>
                    Proxima Questao
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
