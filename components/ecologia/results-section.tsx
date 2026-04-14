"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Trophy, 
  Star, 
  RotateCcw, 
  Home,
  BookOpen,
  Target,
  Sparkles,
  TrendingUp,
  AlertTriangle
} from "lucide-react";
import type { AppView } from "@/app/page";
import { cn } from "@/lib/utils";

interface ResultsSectionProps {
  score: number;
  onRetry: () => void;
  onNavigate: (view: AppView) => void;
}

type PerformanceLevel = "low" | "medium" | "high" | "perfect";

function getPerformanceLevel(score: number): PerformanceLevel {
  const percentage = (score / 20) * 100;
  if (percentage < 50) return "low";
  if (percentage < 70) return "medium";
  if (percentage < 100) return "high";
  return "perfect";
}

function getPerformanceData(level: PerformanceLevel) {
  switch (level) {
    case "low":
      return {
        title: "Precisa Revisar",
        message: "Nao desanime! Volte ao conteudo e tente novamente. Foque nos macetes!",
        icon: AlertTriangle,
        color: "destructive",
        suggestion: "Recomendamos rever o conteudo de estudo antes de tentar novamente."
      };
    case "medium":
      return {
        title: "Bom Progresso!",
        message: "Voce esta no caminho certo! Revise os pontos que errou e tente de novo.",
        icon: TrendingUp,
        color: "warning",
        suggestion: "Use os flashcards para reforcar os conceitos que voce ainda nao domina."
      };
    case "high":
      return {
        title: "Excelente!",
        message: "Otimo trabalho! Voce domina bem o conteudo. Poucos ajustes e voce chega la!",
        icon: Star,
        color: "primary",
        suggestion: "Revise rapidamente os erros e tente conseguir a nota maxima!"
      };
    case "perfect":
      return {
        title: "Perfeito!",
        message: "Parabens! Voce gabaritou! Voce esta pronto para arrasar na prova!",
        icon: Trophy,
        color: "success",
        suggestion: "Voce esta totalmente preparado. Mantenha esse nivel!"
      };
  }
}

export function ResultsSection({ score, onRetry, onNavigate }: ResultsSectionProps) {
  const [showConfetti, setShowConfetti] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);
  
  const level = getPerformanceLevel(score);
  const { title, message, icon: Icon, color, suggestion } = getPerformanceData(level);
  const percentage = Math.round((score / 20) * 100);

  useEffect(() => {
    // Animate score counting
    const duration = 1500;
    const steps = 30;
    const increment = score / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setAnimatedScore(score);
        clearInterval(timer);
        if (level === "perfect" || level === "high") {
          setShowConfetti(true);
        }
      } else {
        setAnimatedScore(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score, level]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            >
              <Sparkles 
                className="h-4 w-4" 
                style={{ 
                  color: ['#22c55e', '#eab308', '#3b82f6', '#f97316'][Math.floor(Math.random() * 4)] 
                }} 
              />
            </div>
          ))}
        </div>
      )}

      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-background to-accent/10 px-4 pt-12 pb-8 sm:px-6 sm:pt-16 sm:pb-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-lg text-center">
          {/* Score Circle */}
          <div className="relative mx-auto mb-6 h-40 w-40">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                className="text-secondary"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(animatedScore / 20) * 283} 283`}
                className={cn(
                  "transition-all duration-500",
                  color === "success" && "text-success",
                  color === "primary" && "text-primary",
                  color === "warning" && "text-warning",
                  color === "destructive" && "text-destructive"
                )}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold">{animatedScore}</span>
              <span className="text-sm text-muted-foreground">de 20</span>
            </div>
          </div>

          {/* Logo */}
          <div className="mb-4">
            <Image
              src="/placeholder-logo.svg"
              alt="Ecologia Turbinada"
              width={64}
              height={64}
              className="mx-auto rounded-xl"
            />
          </div>

          {/* Performance Badge */}
          <div className={cn(
            "inline-flex items-center gap-2 rounded-full px-4 py-2 mb-4",
            color === "success" && "bg-success/20 text-success",
            color === "primary" && "bg-primary/20 text-primary",
            color === "warning" && "bg-warning/20 text-warning",
            color === "destructive" && "bg-destructive/20 text-destructive"
          )}>
            <Icon className="h-5 w-5" />
            <span className="font-semibold">{title}</span>
          </div>

          <h1 className="text-2xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            {percentage}% de Acertos
          </h1>
          <p className="text-muted-foreground">
            {message}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-lg space-y-4">
          {/* Suggestion Card */}
          <Card className={cn(
            "p-5 border-2",
            color === "success" && "bg-success/5 border-success/20",
            color === "primary" && "bg-primary/5 border-primary/20",
            color === "warning" && "bg-warning/5 border-warning/20",
            color === "destructive" && "bg-destructive/5 border-destructive/20"
          )}>
            <div className="flex items-start gap-3">
              <div className={cn(
                "rounded-lg p-2",
                color === "success" && "bg-success/20",
                color === "primary" && "bg-primary/20",
                color === "warning" && "bg-warning/20",
                color === "destructive" && "bg-destructive/20"
              )}>
                <Target className={cn(
                  "h-5 w-5",
                  color === "success" && "text-success",
                  color === "primary" && "text-primary",
                  color === "warning" && "text-warning",
                  color === "destructive" && "text-destructive"
                )} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Proximos Passos</p>
                <p className="text-sm text-muted-foreground mt-1">{suggestion}</p>
              </div>
            </div>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="bg-success/10 border-success/20 p-4 text-center">
              <p className="text-2xl font-bold text-success">{score}</p>
              <p className="text-xs text-muted-foreground">Acertos</p>
            </Card>
            <Card className="bg-destructive/10 border-destructive/20 p-4 text-center">
              <p className="text-2xl font-bold text-destructive">{20 - score}</p>
              <p className="text-xs text-muted-foreground">Erros</p>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4">
            <Button
              size="lg"
              onClick={onRetry}
              className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <RotateCcw className="h-5 w-5" />
              Tentar Novamente
            </Button>

            {(level === "low" || level === "medium") && (
              <Button
                size="lg"
                variant="outline"
                onClick={() => onNavigate("study")}
                className="w-full gap-2"
              >
                <BookOpen className="h-5 w-5" />
                Revisar Conteudo
              </Button>
            )}

            <Button
              size="lg"
              variant="ghost"
              onClick={() => onNavigate("home")}
              className="w-full gap-2"
            >
              <Home className="h-5 w-5" />
              Voltar ao Inicio
            </Button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti 3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
