"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  ChevronDown, 
  ChevronUp, 
  Lightbulb, 
  Car,
  CheckCircle2,
  Leaf,
  Layers,
  Link,
  Network,
  Recycle,
  Droplet,
  Wind,
  Atom,
  Mountain,
  Triangle,
  Heart,
  Swords,
  Map
} from "lucide-react";
import { studyTopics, type StudyTopic } from "@/lib/ecologia-data";
import type { AppProgress } from "@/app/page";
import { cn } from "@/lib/utils";

interface StudySectionProps {
  progress: AppProgress;
  updateProgress: (updates: Partial<AppProgress>) => void;
}

const iconMap: Record<string, React.ElementType> = {
  leaf: Leaf,
  layers: Layers,
  link: Link,
  network: Network,
  recycle: Recycle,
  droplet: Droplet,
  wind: Wind,
  atom: Atom,
  mountain: Mountain,
  triangle: Triangle,
  heart: Heart,
  swords: Swords,
  map: Map,
};

export function StudySection({ progress, updateProgress }: StudySectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());

  useEffect(() => {
    updateProgress({ studyCompleted: completedTopics.size });
  }, [completedTopics, updateProgress]);

  const toggleTopic = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
      // Mark as completed when expanded
      setCompletedTopics((prev) => new Set([...prev, id]));
    }
  };

  const progressPercent = Math.round((completedTopics.size / studyTopics.length) * 100);

  return (
    <div className="min-h-screen pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-lg border-b border-border/50 px-4 py-4 sm:px-6">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-xl font-bold mb-2" style={{ fontFamily: 'var(--font-display)' }}>
            Estudo Interativo
          </h1>
          <div className="flex items-center gap-3">
            <Progress value={progressPercent} className="h-2 flex-1 bg-secondary" />
            <span className="text-sm font-medium text-muted-foreground">
              {completedTopics.size}/{studyTopics.length}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 sm:px-6">
        <div className="mx-auto max-w-2xl space-y-3">
          {studyTopics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              isExpanded={expandedId === topic.id}
              isCompleted={completedTopics.has(topic.id)}
              onToggle={() => toggleTopic(topic.id)}
            />
          ))}
        </div>
      </div>

      {/* Summary Card */}
      <div className="px-4 sm:px-6 pb-6">
        <div className="mx-auto max-w-2xl">
          <Card className="bg-primary/10 border-primary/20 p-5">
            <div className="flex items-center gap-3 mb-3">
              <Image
                src="/placeholder.svg"
                alt="Resumo de ecologia"
                width={48}
                height={48}
                className="rounded-lg"
              />
              <h3 className="font-semibold text-primary flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Resumao Final - Fala em voz alta!
              </h3>
            </div>
            <ul className="space-y-2 text-sm text-foreground">
              <li>• Ecologia = relacao dos seres vivos com o ambiente</li>
              <li>• Cadeia = sequencia alimentar</li>
              <li>• Teia = varias cadeias juntas</li>
              <li>• Energia sempre diminui</li>
              <li>• Nitrogenio = bacterias</li>
              <li>• Fosforo = rocha</li>
              <li>• Habitat = onde vive</li>
              <li>• Nicho = funcao</li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}

interface TopicCardProps {
  topic: StudyTopic;
  isExpanded: boolean;
  isCompleted: boolean;
  onToggle: () => void;
}

function TopicCard({ topic, isExpanded, isCompleted, onToggle }: TopicCardProps) {
  const Icon = iconMap[topic.icon] || Leaf;

  return (
    <Card
      className={cn(
        "overflow-hidden transition-all duration-300",
        isExpanded 
          ? "bg-card border-primary/50 shadow-lg shadow-primary/10" 
          : "bg-card/50 border-border/50 hover:bg-card hover:border-border"
      )}
    >
      <Button
        variant="ghost"
        className="w-full justify-between p-4 h-auto hover:bg-transparent"
        onClick={onToggle}
      >
        <div className="flex items-center gap-3">
          <div className={cn(
            "rounded-xl p-2.5 transition-colors",
            isExpanded ? "bg-primary/20" : "bg-secondary"
          )}>
            <Icon className={cn(
              "h-5 w-5 transition-colors",
              isExpanded ? "text-primary" : "text-muted-foreground"
            )} />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-foreground">{topic.title}</h3>
              {isCompleted && (
                <CheckCircle2 className="h-4 w-4 text-success" />
              )}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-1">
              {topic.summary}
            </p>
          </div>
        </div>
        <div className={cn(
          "ml-2 rounded-full p-1 transition-colors",
          isExpanded ? "bg-primary/20" : "bg-secondary"
        )}>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4 text-primary" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </Button>

      {/* Expanded Content */}
      <div className={cn(
        "overflow-hidden transition-all duration-300",
        isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-4 pb-4 space-y-4">
          {/* Main Content */}
          <div className="rounded-lg bg-secondary/50 p-4">
            <p className="text-sm leading-relaxed text-foreground">
              {topic.content}
            </p>
          </div>

          {/* Example with Car analogy */}
          {topic.example && (
            <div className="rounded-lg bg-accent/10 border border-accent/20 p-4">
              <div className="flex items-center gap-2 mb-2">
                <Car className="h-4 w-4 text-accent" />
                <span className="text-sm font-medium text-accent">Analogia do Carro</span>
              </div>
              <p className="text-sm text-foreground">
                {topic.example}
              </p>
            </div>
          )}

          {/* Macete */}
          <div className="rounded-lg bg-primary/10 border border-primary/20 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Lightbulb className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Macete de Prova</span>
            </div>
            <p className="text-sm font-medium text-foreground">
              {topic.macete}
            </p>
          </div>
        </div>
      </div>
    </Card>
  );
}
