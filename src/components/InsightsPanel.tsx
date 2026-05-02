"use client"

import { Note } from '@/lib/notes';
import { calculateNoteStats } from '@/lib/stats';
import { useMemo } from 'react';
import { StickyNote, CheckCircle2, Lightbulb, Banknote, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InsightsPanelProps {
  notes: Note[];
  className?: string;
}

export function InsightsPanel({ notes, className }: InsightsPanelProps) {
  const stats = useMemo(() => calculateNoteStats(notes), [notes]);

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
      label: 'Intentions',
      value: stats.totalTasks,
      icon: CheckCircle2,
      color: 'text-primary',
      bg: 'bg-primary/5',
      border: 'border-primary/5'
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
      label: 'Flow',
      value: stats.totalExpenses,
      icon: Banknote,
      color: 'text-emerald-600/70',
      bg: 'bg-emerald-50/50',
      border: 'border-emerald-100/20'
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
          <span className={cn("text-2xl font-bold tracking-tight", item.color)}>
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}