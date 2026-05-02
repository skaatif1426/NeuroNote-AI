"use client"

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
  const title = note.summary || 'Untitled Note';
  
  // Preview logic: take the content excluding the summary line if possible
  const contentWithoutTitle = note.content.replace(note.summary, '').trim();
  const preview = contentWithoutTitle || 'No additional content...';

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this note?')) {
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
      className="group relative bg-card border border-border/50 rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:scale-[1.01] hover:border-primary/30 active:scale-95 note-card-shadow overflow-hidden"
    >
      {note.aiEnhanced && (
        <div className="absolute top-0 right-0 p-1.5 bg-accent/10 rounded-bl-xl border-l border-b border-accent/20">
          <Sparkles className="w-3 h-3 text-accent" />
        </div>
      )}

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors pr-6">
              {title}
            </h3>
            {/* Sync Status Badge */}
            <div className={cn(
              "flex items-center gap-1 text-[9px] font-bold uppercase tracking-tighter px-1.5 py-0.5 rounded-md border shrink-0",
              note.syncStatus === 'synced' ? "bg-emerald-50 text-emerald-600 border-emerald-100" :
              note.syncStatus === 'pending' ? "bg-amber-50 text-amber-600 border-amber-100" :
              note.syncStatus === 'failed' ? "bg-rose-50 text-rose-600 border-rose-100" :
              "bg-secondary text-muted-foreground border-border/50"
            )}>
              {note.syncStatus === 'synced' && <Cloud className="w-2 h-2" />}
              {note.syncStatus}
            </div>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed h-10">
            {preview}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 mt-1">
          {hasTasks && (
            <div className="flex items-center gap-1 text-[10px] font-bold text-primary bg-primary/5 px-2 py-0.5 rounded-full border border-primary/10">
              <CheckCircle2 className="w-2.5 h-2.5" />
              TASK
            </div>
          )}
          {hasIdeas && (
            <div className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
              < Lightbulb className="w-2.5 h-2.5" />
              IDEA
            </div>
          )}
          {hasExpenses && (
            <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <Banknote className="w-2.5 h-2.5" />
              MONEY
            </div>
          )}
          {hasImportant && (
            <div className="flex items-center gap-1 text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full border border-rose-200">
              <AlertCircle className="w-2.5 h-2.5" />
              URGENT
            </div>
          )}
          {note.tags && note.tags.slice(0, 2).map(tag => (
            <div key={tag} className="text-[10px] font-bold text-muted-foreground/60 bg-secondary px-2 py-0.5 rounded-full border border-border/50">
              #{tag.toUpperCase()}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60">
            {formatDistanceToNow(note.updatedAt, { addSuffix: true })}
          </span>
        </div>
      </div>

      <button
        onClick={handleDelete}
        className="absolute bottom-4 right-4 p-2 rounded-full opacity-0 group-hover:opacity-100 hover:bg-destructive/10 text-destructive transition-all duration-200 z-10"
        aria-label="Delete note"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}
