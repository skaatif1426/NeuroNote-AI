"use client"

import { Note } from '@/lib/notes';
import { formatDistanceToNow } from 'date-fns';
import { Trash2 } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface NoteCardProps {
  note: Note;
  onClick: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NoteCard({ note, onClick, onDelete }: NoteCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  const lines = note.content.trim().split('\n');
  const title = lines[0] || 'Untitled Note';
  const preview = lines.slice(1).join(' ') || 'No additional content...';

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(note.id);
  };

  return (
    <div 
      onClick={() => onClick(note.id)}
      className="group relative bg-card border border-border/50 rounded-2xl p-5 cursor-pointer transition-all duration-200 hover:scale-[1.01] hover:border-primary/30 active:scale-95 note-card-shadow"
    >
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {preview}
        </p>
        <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground/60 mt-1">
          {formatDistanceToNow(note.updatedAt, { addSuffix: true })}
        </span>
      </div>

      <button
        onClick={handleDelete}
        className="absolute top-4 right-4 p-2 rounded-full opacity-0 group-hover:opacity-100 hover:bg-destructive/10 text-destructive transition-all duration-200"
        aria-label="Delete note"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  );
}