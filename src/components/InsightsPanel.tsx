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
      label: 'Notes',
      value: stats.totalNotes,
      icon: StickyNote,
      color: 'text-primary',
      bg: 'bg-primary/5',
      border: 'border-primary/10'
    },
    {
      label: 'Tasks',
      value: stats.totalTasks,
      icon: CheckCircle2,
      color: 'text-primary',
      bg: 'bg-primary/5',
      border: 'border-primary/10'
    },
    {
      label: 'Ideas',
      value: stats.totalIdeas,
      icon: Lightbulb,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      border: 'border-amber-100'
    },
    {
      label: 'Money',
      value: stats.totalExpenses,
      icon: Banknote,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      border: 'border-emerald-100'
    },
    {
      label: 'Urgent',
      value: stats.totalImportant,
      icon: AlertCircle,
      color: 'text-rose-600',
      bg: 'bg-rose-50',
      border: 'border-rose-100'
    }
  ];

  return (
    <div className={cn("grid grid-cols-2 sm:grid-cols-5 gap-3", className)}>
      {statItems.map((item) => (
        <div 
          key={item.label}
          className={cn(
            "flex flex-col gap-1 p-3 rounded-2xl border transition-all duration-300 hover:shadow-sm",
            item.bg,
            item.border
          )}
        >
          <div className="flex items-center gap-2">
            <item.icon className={cn("w-3.5 h-3.5", item.color)} />
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground/70">
              {item.label}
            </span>
          </div>
          <span className={cn("text-xl font-bold tracking-tight", item.color)}>
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}
