"use client"

import { useState, useEffect, useRef, useCallback } from 'react';
import { Note } from '@/lib/notes';
import { ChevronLeft, CheckCircle2 } from 'lucide-react';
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

  // Focus on mount
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
      // Move cursor to end
      textareaRef.current.setSelectionRange(content.length, content.length);
    }
  }, []);

  const triggerSave = useCallback((newContent: string) => {
    if (newContent.trim() !== '') {
      setIsSaving(true);
      onSave(initialNote.id, newContent);
      setIsSaving(false);
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 2000);
    }
  }, [initialNote.id, onSave]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setContent(value);

    // Debounce save (500-800ms)
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      triggerSave(value);
    }, 600);
  };

  const handleBack = () => {
    // Final save before exiting
    if (content.trim() !== '' && content !== initialNote.content) {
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
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        
        <div className="flex items-center gap-2">
          {showSaved && (
            <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full animate-in fade-in slide-in-from-top-1 duration-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">Saved</span>
            </div>
          )}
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