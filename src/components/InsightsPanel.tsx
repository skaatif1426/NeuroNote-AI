"use client"

import { Note } from '@/lib/notes';
import { calculateNoteStats } from '@/lib/stats';
import { useMemo, useEffect, useState } from 'react';
import { StickyNote, CheckCircle2, Lightbulb, Banknote, AlertCircle, Activity, Target } from 'lucide-react';
import { cn } from '@/lib/utils';
import { habitService } from '@/lib/habit-service';

interface InsightsPanelProps {
  notes: Note[];
  className?: string;
}

export function InsightsPanel({ notes, className }: InsightsPanelProps) {
  const stats = useMemo(() => calculateNoteStats(notes), [notes]);
  const [weeklyCount, setWeeklyCount] = useState(0);

  useEffect(() => {
    const habitStats = habitService.getStats();
    setWeeklyCount(habitStats.notesThisWeek);
  }, [notes]);

  if (notes.length === 0) return null;

  const statItems = [
    {
      label: 'Thoughts',
      value: stats.totalNotes,
      icon: StickyNote,
      color: 'text-primary',
      bg: 'bg-primary/5',
      border: 'border-primary/5'
    },
    {
      label: 'Weekly Flow',
      value: weeklyCount,
      icon: Activity,
      color: 'text-accent',
      bg: 'bg-accent/5',
      border: 'border-accent/5'
    },
    {
      label: 'Focus',
      value: stats.dominantType,
      icon: Target,
      color: 'text-emerald-600/70',
      bg: 'bg-emerald-50/50',
      border: 'border-emerald-100/20'
    },
    {
      label: 'Sparks',
      value: stats.totalIdeas,
      icon: Lightbulb,
      color: 'text-amber-600/70',
      bg: 'bg-amber-50/50',
      border: 'border-amber-100/20'
    },
    {
      label: 'Critical',
      value: stats.totalImportant,
      icon: AlertCircle,
      color: 'text-rose-600/70',
      bg: 'bg-rose-50/50',
      border: 'border-rose-100/20'
    }
  ];

  return (
    <div className={cn("grid grid-cols-2 sm:grid-cols-5 gap-4", className)}>
      {statItems.map((item) => (
        <div 
          key={item.label}
          className={cn(
            "flex flex-col gap-2 p-4 rounded-[1.5rem] border transition-all duration-500 hover:scale-[1.02] note-card-shadow bg-card",
            item.border
          )}
        >
          <div className="flex items-center gap-2">
            <item.icon className={cn("w-3.5 h-3.5", item.color)} />
            <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground/40">
              {item.label}
            </span>
          </div>
          <span className={cn("text-xl font-bold tracking-tight truncate", item.color)}>
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}
