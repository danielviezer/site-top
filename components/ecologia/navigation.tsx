"use client";

import { Button } from "@/components/ui/button";
import { 
  Home, 
  BookOpen, 
  Brain, 
  Trophy
} from "lucide-react";
import type { AppView } from "@/app/page";
import { cn } from "@/lib/utils";

interface NavigationProps {
  currentView: AppView;
  onNavigate: (view: AppView) => void;
}

const navItems = [
  { view: "home" as AppView, icon: Home, label: "Inicio" },
  { view: "study" as AppView, icon: BookOpen, label: "Estudo" },
  { view: "flashcards" as AppView, icon: Brain, label: "Flashcards" },
  { view: "quiz" as AppView, icon: Trophy, label: "Quiz" },
];

export function Navigation({ currentView, onNavigate }: NavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-t border-border/50">
      <div className="mx-auto max-w-lg px-2 py-2">
        <div className="flex items-center justify-around">
          {navItems.map(({ view, icon: Icon, label }) => {
            const isActive = currentView === view;
            
            return (
              <Button
                key={view}
                variant="ghost"
                onClick={() => onNavigate(view)}
                className={cn(
                  "flex-1 flex-col gap-1 h-auto py-2 rounded-xl transition-all",
                  isActive 
                    ? "bg-primary/10 text-primary hover:bg-primary/15" 
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                <Icon className={cn(
                  "h-5 w-5 transition-transform",
                  isActive && "scale-110"
                )} />
                <span className="text-xs font-medium">{label}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
