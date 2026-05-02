"use client"

import { useState, useEffect } from 'react';
import { Note } from '@/lib/notes';
import { formatDistanceToNow } from 'date-fns';
import { Trash2, CheckCircle2, Lightbulb, Banknote, AlertCircle, Sparkles, Cloud } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NoteCardProps {
  note: Note;
  onClick: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, onClick, onDelete }: NoteCardProps) {
  const [relativeTime, setRelativeTime] = useState<string>('');

  useEffect(() => {
    setRelativeTime(formatDistanceToNow(note.updatedAt, { addSuffix: true }));
  }, [note.updatedAt]);

  const title = note.summary || 'Untitled thought';
  
  // Random variation in preview length for a less robotic look
  const preview = note.content.replace(note.summary, '').trim() || 'Empty...';

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Let this thought go?')) {
      onDelete(note.id);
    }
  };

  const hasTasks = note.structured.tasks.length > 0;
  const hasIdeas = note.structured.ideas.length > 0;
  const hasExpenses = note.structured.expenses.length > 0;
  const hasImportant = note.structured.important.length > 0;

  return (
    <div 
      onClick={() => onClick(note.id)}
      className="group relative bg-card border border-border/30 rounded-[2rem] p-6 cursor-pointer transition-all duration-300 hover:border-primary/20 active:scale-[0.98] note-card-shadow overflow-hidden"
    >
      {note.aiEnhanced && (
        <div className="absolute top-0 right-0 p-2.5 bg-accent/5 rounded-bl-2xl">
          <Sparkles className="w-3.5 h-3.5 text-accent/60" />
        </div>
      )}

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-xl font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors pr-6">
              {title}
            </h3>
            <div className={cn(
              "flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-tight px-2 py-1 rounded-full shrink-0",
              note.syncStatus === 'synced' ? "bg-emerald-50 text-emerald-600/80" :
              note.syncStatus === 'pending' ? "bg-amber-50 text-amber-600/80" :
              "bg-secondary/50 text-muted-foreground/40"
            )}>
              {note.syncStatus === 'synced' && <Cloud className="w-2.5 h-2.5" />}
              {note.syncStatus === 'synced' ? 'Protected' : 'Local'}
            </div>
          </div>
          <p className="text-base text-muted-foreground/80 line-clamp-2 leading-relaxed h-12 overflow-hidden italic">
            {preview}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-2">
          {hasTasks && (
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-primary bg-primary/5 px-3 py-1 rounded-full border border-primary/5">
              <CheckCircle2 className="w-3 h-3" />
              INTENTION
            </div>
          )}
          {hasIdeas && (
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
              < Lightbulb className="w-3 h-3" />
              SPARK
            </div>
          )}
          {hasExpenses && (
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
              <Banknote className="w-3 h-3" />
              FLOW
            </div>
          )}
          {hasImportant && (
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-100">
              <AlertCircle className="w-3 h-3" />
              CRITICAL
            </div>
          )}
          {note.tags && note.tags.slice(0, 2).map(tag => (
            <div key={tag} className="text-[10px] font-bold text-muted-foreground/50 bg-secondary/30 px-3 py-1 rounded-full border border-border/20">
              #{tag.toLowerCase()}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-[11px] font-medium text-muted-foreground/40 italic">
            {relativeTime}
          </span>
        </div>
      </div>

      <button
        onClick={handleDelete}
        className="absolute bottom-6 right-6 p-2.5 rounded-xl opacity-0 group-hover:opacity-100 hover:bg-destructive/5 text-destructive/40 hover:text-destructive transition-all duration-300 z-10"
        aria-label="Delete note"
      >
        <Trash2 className="w-4.5 h-4.5" />
      </button>
    </div>
  );
}