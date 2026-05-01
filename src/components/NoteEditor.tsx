"use client"

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Note } from '@/lib/notes';
import { ChevronLeft, CheckCircle2, Loader2, Lightbulb, Banknote, AlertCircle, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { extractStructure } from '@/lib/extractor';
import { ScrollArea } from '@/components/ui/scroll-area';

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

  // Re-calculate structured data locally for instant UI feedback
  const structured = useMemo(() => extractStructure(content), [content]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  const triggerSave = useCallback((newContent: string) => {
    const trimmed = newContent.trim();
    if (trimmed !== lastSavedContent.current) {
      setIsSaving(true);
      onSave(initialNote.id, newContent);
      lastSavedContent.current = newContent;
      
      setIsSaving(false);
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 2000);
    }
  }, [initialNote.id, onSave]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setContent(value);

    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      triggerSave(value);
    }, 600);
  };

  const handleBack = () => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    if (content !== lastSavedContent.current) {
      onSave(initialNote.id, content);
    }
    onBack();
  };

  const hasAnyStructure = structured.tasks.length > 0 || 
                          structured.ideas.length > 0 || 
                          structured.expenses.length > 0 || 
                          structured.important.length > 0;

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300">
      <header className="flex items-center justify-between px-4 py-3 border-b border-border/10 bg-background/80 backdrop-blur-md shrink-0">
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

      <main className="flex-1 overflow-hidden flex flex-col md:flex-row">
        <div className="flex-1 flex flex-col relative">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleChange}
            placeholder="Start typing your brilliance..."
            className="flex-1 w-full bg-transparent p-6 text-lg md:text-xl font-medium resize-none outline-none editor-textarea leading-relaxed text-foreground placeholder:text-muted-foreground/30"
            spellCheck="false"
          />
        </div>

        {hasAnyStructure && (
          <aside className="w-full md:w-80 border-t md:border-t-0 md:border-l border-border/10 bg-secondary/30 backdrop-blur-sm p-6 overflow-y-auto max-h-[40vh] md:max-h-full">
            <div className="flex items-center gap-2 mb-6 text-primary">
              <Sparkles className="w-4 h-4" />
              <h2 className="text-xs font-bold uppercase tracking-widest">Smart Structure</h2>
            </div>

            <div className="space-y-8">
              {structured.tasks.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center gap-2 text-primary">
                    <CheckCircle2 className="w-4 h-4" />
                    <h3 className="text-sm font-semibold">Tasks</h3>
                  </div>
                  <ul className="space-y-2">
                    {structured.tasks.map((task, i) => (
                      <li key={i} className="text-sm text-foreground/80 leading-relaxed pl-6 relative before:absolute before:left-1 before:top-2 before:w-1.5 before:h-1.5 before:bg-primary/40 before:rounded-full">
                        {task}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {structured.expenses.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center gap-2 text-emerald-600">
                    <Banknote className="w-4 h-4" />
                    <h3 className="text-sm font-semibold">Expenses</h3>
                  </div>
                  <ul className="space-y-2">
                    {structured.expenses.map((expense, i) => (
                      <li key={i} className="text-sm text-foreground/80 leading-relaxed pl-6 relative before:absolute before:left-1 before:top-2 before:w-1.5 before:h-1.5 before:bg-emerald-400 before:rounded-full">
                        {expense}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {structured.ideas.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center gap-2 text-amber-600">
                    <Lightbulb className="w-4 h-4" />
                    <h3 className="text-sm font-semibold">Ideas</h3>
                  </div>
                  <ul className="space-y-2">
                    {structured.ideas.map((idea, i) => (
                      <li key={i} className="text-sm text-foreground/80 leading-relaxed pl-6 relative before:absolute before:left-1 before:top-2 before:w-1.5 before:h-1.5 before:bg-amber-400 before:rounded-full">
                        {idea}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {structured.important.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center gap-2 text-rose-600">
                    <AlertCircle className="w-4 h-4" />
                    <h3 className="text-sm font-semibold">Important</h3>
                  </div>
                  <ul className="space-y-2">
                    {structured.important.map((imp, i) => (
                      <li key={i} className="text-sm text-foreground/80 leading-relaxed pl-6 relative before:absolute before:left-1 before:top-2 before:w-1.5 before:h-1.5 before:bg-rose-400 before:rounded-full">
                        {imp}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </aside>
        )}
      </main>
    </div>
  );
}
