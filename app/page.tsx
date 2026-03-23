"use client";

import { useState } from "react";
import { HomeScreen } from "@/components/ecologia/home-screen";
import { StudySection } from "@/components/ecologia/study-section";
import { FlashcardSection } from "@/components/ecologia/flashcard-section";
import { QuizSection } from "@/components/ecologia/quiz-section";
import { ResultsSection } from "@/components/ecologia/results-section";
import { Navigation } from "@/components/ecologia/navigation";

export type AppView = "home" | "study" | "flashcards" | "quiz" | "results";

export interface AppProgress {
  studyCompleted: number;
  flashcardsReviewed: number;
  quizScore: number;
  quizCompleted: boolean;
}

export default function EcologiaApp() {
  const [currentView, setCurrentView] = useState<AppView>("home");
  const [progress, setProgress] = useState<AppProgress>({
    studyCompleted: 0,
    flashcardsReviewed: 0,
    quizScore: 0,
    quizCompleted: false,
  });

  const updateProgress = (updates: Partial<AppProgress>) => {
    setProgress((prev) => ({ ...prev, ...updates }));
  };

  const resetQuiz = () => {
    setProgress((prev) => ({ ...prev, quizScore: 0, quizCompleted: false }));
    setCurrentView("quiz");
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {currentView === "home" && (
        <HomeScreen
          progress={progress}
          onNavigate={setCurrentView}
        />
      )}
      
      {currentView === "study" && (
        <StudySection
          progress={progress}
          updateProgress={updateProgress}
        />
      )}
      
      {currentView === "flashcards" && (
        <FlashcardSection
          progress={progress}
          updateProgress={updateProgress}
        />
      )}
      
      {currentView === "quiz" && (
        <QuizSection
          onComplete={(score) => {
            updateProgress({ quizScore: score, quizCompleted: true });
            setCurrentView("results");
          }}
        />
      )}
      
      {currentView === "results" && (
        <ResultsSection
          score={progress.quizScore}
          onRetry={resetQuiz}
          onNavigate={setCurrentView}
        />
      )}
      
      {currentView !== "home" && currentView !== "results" && (
        <Navigation
          currentView={currentView}
          onNavigate={setCurrentView}
        />
      )}
    </div>
  );
}
