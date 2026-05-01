"use client"

import { useState, useEffect, useRef, useCallback } from 'react';
import { Note } from '@/lib/notes';
import { ChevronLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NoteEditorProps {
  initialNote: Note;
  onSave: (id: string, content: string) => void;
  onBack: () => void;
}

export function NoteEditor({ initialNote, onSave, onBack }: NoteEditorProps) {
  const [content, setContent] = useState(initialNote.content);
  const [isSaving, setIsSaving] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const lastSavedContent = useRef(initialNote.content);

  // Auto-focus on mount
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
      // If it's a new note, content is empty, cursor at 0. 
      // If existing, user might want to start at the end or wherever they click.
      // Default browser focus behavior is usually fine.
    }
  }, []);

  const triggerSave = useCallback((newContent: string) => {
    const trimmed = newContent.trim();
    if (trimmed !== lastSavedContent.current) {
      setIsSaving(true);
      onSave(initialNote.id, newContent);
      lastSavedContent.current = newContent;
      
      // Visual feedback
      setIsSaving(false);
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 2000);
    }
  }, [initialNote.id, onSave]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setContent(value);

    // Debounce save (600ms inactivity)
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      triggerSave(value);
    }, 600);
  };

  const handleBack = () => {
    // Clear any pending timers
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    
    // Final save check before exiting to ensure latest content is preserved
    if (content !== lastSavedContent.current) {
      onSave(initialNote.id, content);
    }
    onBack();
  };

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300">
      <header className="flex items-center justify-between px-4 py-3 border-b border-border/10 bg-background/80 backdrop-blur-md">
        <button 
          onClick={handleBack}
          className="p-2 -ml-2 rounded-full hover:bg-secondary active:scale-90 transition-all text-primary"
          aria-label="Back to notes"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex items-center gap-2 h-8">
          {isSaving ? (
            <div className="flex items-center gap-1.5 px-3 py-1 text-muted-foreground">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              <span className="text-xs font-medium">Saving...</span>
            </div>
          ) : showSaved ? (
            <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full animate-in fade-in slide-in-from-top-1 duration-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Saved</span>
            </div>
          ) : null}
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleChange}
          placeholder="Start typing your brilliance..."
          className="flex-1 w-full bg-transparent p-6 text-lg md:text-xl font-medium resize-none outline-none editor-textarea leading-relaxed text-foreground placeholder:text-muted-foreground/30"
          spellCheck="false"
        />
      </main>
    </div>
  );
}
