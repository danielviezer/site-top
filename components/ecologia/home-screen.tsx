"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  BookOpen, 
  Brain, 
  Trophy, 
  Sparkles,
  ChevronRight,
  Leaf,
  Zap
} from "lucide-react";
import type { AppProgress, AppView } from "@/app/page";

interface HomeScreenProps {
  progress: AppProgress;
  onNavigate: (view: AppView) => void;
}

export function HomeScreen({ progress, onNavigate }: HomeScreenProps) {
  const totalProgress = Math.round(
    ((progress.studyCompleted / 13) * 40 +
      (progress.flashcardsReviewed / 20) * 30 +
      (progress.quizCompleted ? 30 : 0))
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-background to-accent/10 px-4 pt-12 pb-8 sm:px-6 sm:pt-16 sm:pb-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        </div>
        
        <div className="relative mx-auto max-w-lg text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-sm font-medium text-primary">
            <Image
              src="/placeholder-logo.svg"
              alt="Ecologia Turbinada logo"
              width={20}
              height={20}
              className="h-5 w-5"
              priority
            />
            <span>Biologia - Ecologia</span>
          </div>
          
          <h1 className="mb-3 text-4xl font-bold tracking-tight sm:text-5xl" style={{ fontFamily: 'var(--font-display)' }}>
            Ecologia Turbinada
          </h1>
          
          <p className="mb-6 text-lg text-muted-foreground">
            Do zero ao 10 com analogias de carros que voce nunca vai esquecer!
          </p>
          
          <Button
            size="lg"
            onClick={() => onNavigate("study")}
            className="group gap-2 bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-6 rounded-xl shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
          >
            <Zap className="h-5 w-5" />
            Comecar Agora
            <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>

      {/* Progress Section */}
      <div className="px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-lg">
          <Card className="bg-card/50 backdrop-blur border-border/50 p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">Progresso Geral</span>
              <span className="text-sm font-bold text-primary">{totalProgress}%</span>
            </div>
            <Progress value={totalProgress} className="h-3 bg-secondary" />
            <p className="mt-3 text-xs text-muted-foreground text-center">
              {totalProgress === 0 
                ? "Comece sua jornada de estudos!" 
                : totalProgress < 50 
                  ? "Continue assim! Voce esta progredindo!" 
                  : totalProgress < 100 
                    ? "Excelente! Quase la!" 
                    : "Parabens! Voce completou tudo!"}
            </p>
          </Card>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="flex-1 px-4 pb-8 sm:px-6">
        <div className="mx-auto max-w-lg space-y-4">
          <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
            Modos de Estudo
          </h2>
          
          <NavigationCard
            icon={BookOpen}
            title="Estudo Interativo"
            description="Cards expandiveis com conteudo simplificado e macetes"
            progress={Math.round((progress.studyCompleted / 13) * 100)}
            color="primary"
            onClick={() => onNavigate("study")}
          />
          
          <NavigationCard
            icon={Brain}
            title="Flashcards"
            description="Revise com cartoes de memoria e teste seu conhecimento"
            progress={Math.round((progress.flashcardsReviewed / 20) * 100)}
            color="accent"
            onClick={() => onNavigate("flashcards")}
          />
          
          <NavigationCard
            icon={Trophy}
            title="Quiz Simulado"
            description="20 questoes para testar tudo que aprendeu"
            progress={progress.quizCompleted ? 100 : 0}
            color="chart-1"
            onClick={() => onNavigate("quiz")}
            badge={progress.quizCompleted ? `${progress.quizScore}/20` : undefined}
          />
        </div>
      </div>

      {/* Footer Tip */}
      <div className="px-4 pb-6 sm:px-6">
        <div className="mx-auto max-w-lg">
          <Card className="bg-accent/10 border-accent/20 p-4">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-accent/20 p-2">
                <Image
                  src="/placeholder-logo.png"
                  alt="Dica de estudo"
                  width={20}
                  height={20}
                  className="h-5 w-5"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Dica de Estudo</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Leia, feche o material, explique em voz alta como se fosse sobre carros. Se travar, revise e repita!
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

interface NavigationCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  progress: number;
  color: string;
  onClick: () => void;
  badge?: string;
}

function NavigationCard({ 
  icon: Icon, 
  title, 
  description, 
  progress, 
  color, 
  onClick,
  badge 
}: NavigationCardProps) {
  return (
    <Card
      className="group cursor-pointer bg-card/50 backdrop-blur border-border/50 p-4 transition-all hover:bg-card hover:border-border hover:shadow-lg active:scale-[0.98]"
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        <div className={`rounded-xl bg-${color}/20 p-3 transition-transform group-hover:scale-110`}>
          <Icon className={`h-6 w-6 text-${color}`} />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-foreground">{title}</h3>
            {badge && (
              <span className="rounded-full bg-primary/20 px-2 py-0.5 text-xs font-medium text-primary">
                {badge}
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground line-clamp-1">{description}</p>
          
          {progress > 0 && (
            <div className="mt-2 flex items-center gap-2">
              <Progress value={progress} className="h-1.5 flex-1 bg-secondary" />
              <span className="text-xs font-medium text-muted-foreground">{progress}%</span>
            </div>
          )}
        </div>
        
        <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
      </div>
    </Card>
  );
}
