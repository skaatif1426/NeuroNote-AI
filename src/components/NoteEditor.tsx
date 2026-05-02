"use client"

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Note } from '@/lib/notes';
import { ChevronLeft, CheckCircle2, Loader2, Lightbulb, Banknote, AlertCircle, Sparkles, Wand2, Tag, Share2, Copy, FileDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { extractStructure } from '@/lib/extractor';
import { enhanceNote } from '@/ai/flows/enhance-note-flow';
import { toast } from '@/hooks/use-toast';
import { shareNote, copyToClipboard, downloadAsTxt } from '@/lib/export';

interface NoteEditorProps {
  initialNote: Note;
  onSave: (id: string, content: string, aiData?: Partial<Note>) => void;
  onBack: () => void;
}

export function NoteEditor({ initialNote, onSave, onBack }: NoteEditorProps) {
  const [content, setContent] = useState(initialNote.content);
  const [isSaving, setIsSaving] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  
  const [currentAiData, setCurrentAiData] = useState<Partial<Note>>({
    structured: initialNote.structured,
    summary: initialNote.summary,
    tags: initialNote.tags,
    aiEnhanced: initialNote.aiEnhanced
  });

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const debounceTimer = useRef<NodeJS.Timeout | null>(null);
  const lastSavedContent = useRef(initialNote.content);

  const ruleBasedStructure = useMemo(() => extractStructure(content), [content]);
  const displayStructured = currentAiData.aiEnhanced ? currentAiData.structured! : ruleBasedStructure;

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  const triggerSave = useCallback((newContent: string, aiData?: Partial<Note>) => {
    const trimmed = newContent.trim();
    if (trimmed !== lastSavedContent.current || aiData) {
      setIsSaving(true);
      onSave(initialNote.id, newContent, aiData);
      lastSavedContent.current = newContent;
      setIsSaving(false);
      setShowSaved(true);
      setTimeout(() => setShowSaved(false), 2000);
    }
  }, [initialNote.id, onSave]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setContent(value);

    if (currentAiData.aiEnhanced) {
      setCurrentAiData(prev => ({ ...prev, aiEnhanced: false }));
    }

    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      triggerSave(value);
    }, 1200); // Slower debounce for a more relaxed feel
  };

  const handleEnhanceWithAI = async () => {
    if (!content.trim()) return;
    
    setIsEnhancing(true);
    try {
      const result = await enhanceNote({ content });
      const aiNoteData: Partial<Note> = {
        summary: result.summary,
        structured: {
          tasks: result.tasks,
          ideas: result.ideas,
          expenses: result.expenses,
          important: result.important,
        },
        tags: result.tags,
        aiEnhanced: true
      };
      
      setCurrentAiData(aiNoteData);
      triggerSave(content, aiNoteData);
      
      toast({
        title: "Tidied up",
        description: "Your thoughts are now structured.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI is resting",
        description: "Your note is safe locally.",
      });
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleBack = () => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    if (content !== lastSavedContent.current) {
      onSave(initialNote.id, content, currentAiData.aiEnhanced ? currentAiData : undefined);
    }
    onBack();
  };

  const handleCopy = async () => {
    if (!content.trim()) return;
    const success = await copyToClipboard(content);
    if (success) {
      toast({
        title: "Copied",
        description: "Ready to be shared.",
      });
    }
  };

  const hasAnyStructure = displayStructured.tasks.length > 0 || 
                          displayStructured.ideas.length > 0 || 
                          displayStructured.expenses.length > 0 || 
                          displayStructured.important.length > 0;

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col animate-in fade-in slide-in-from-bottom-6 duration-500">
      <header className="flex items-center justify-between px-6 py-5 bg-background/80 backdrop-blur-xl shrink-0">
        <div className="flex items-center gap-3">
          <button 
            onClick={handleBack}
            className="p-3 -ml-3 rounded-full hover:bg-secondary/50 active:scale-90 transition-all text-primary"
            aria-label="Return"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>
          
          <div className="flex items-center gap-1 opacity-60">
            <button onClick={handleCopy} className="p-2.5 rounded-xl hover:bg-secondary transition-all soft-press"><Copy className="w-4.5 h-4.5" /></button>
            <button onClick={() => shareNote({ ...initialNote, content })} className="p-2.5 rounded-xl hover:bg-secondary transition-all soft-press"><Share2 className="w-4.5 h-4.5" /></button>
          </div>
        </div>
        
        <div className="flex items-center gap-3 h-10">
          {showSaved ? (
            <div className="flex items-center gap-2 px-4 py-1.5 bg-primary/5 text-primary rounded-full animate-in fade-in slide-in-from-top-2 duration-500">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Saved quietly</span>
            </div>
          ) : isSaving ? (
            <div className="flex items-center gap-2 px-4 py-1.5 text-muted-foreground/40">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-xs font-bold">Saving...</span>
            </div>
          ) : null}
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col md:flex-row">
        <div className="flex-1 flex flex-col relative px-8 py-4">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={handleChange}
            placeholder="What's on your mind?"
            className="flex-1 w-full bg-transparent text-xl md:text-2xl font-medium resize-none outline-none editor-textarea leading-relaxed text-foreground placeholder:text-muted-foreground/20"
            spellCheck="false"
          />
        </div>

        <aside className="w-full md:w-[22rem] bg-secondary/10 backdrop-blur-sm p-10 overflow-y-auto max-h-[50vh] md:max-h-full border-t md:border-t-0 md:border-l border-border/10">
          <div className="flex flex-col gap-10">
            <button
              onClick={handleEnhanceWithAI}
              disabled={isEnhancing || !content.trim()}
              className={cn(
                "w-full flex items-center justify-center gap-3 py-5 rounded-[1.75rem] font-bold text-sm transition-all duration-300 soft-press",
                isEnhancing 
                  ? "bg-secondary text-muted-foreground/40" 
                  : "bg-primary text-white shadow-xl shadow-primary/10 hover:shadow-primary/20"
              )}
            >
              {isEnhancing ? <Loader2 className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
              {isEnhancing ? "Listening..." : "Give it structure"}
            </button>

            {currentAiData.tags && currentAiData.tags.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground/30">Context</h3>
                <div className="flex flex-wrap gap-2">
                  {currentAiData.tags.map(tag => (
                    <span key={tag} className="px-4 py-1.5 bg-background/50 rounded-full border border-border/5 text-[11px] font-bold text-muted-foreground/60">
                      #{tag.toLowerCase()}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {hasAnyStructure && (
              <div className="space-y-10 animate-in fade-in duration-700">
                <div className="flex items-center gap-3 opacity-30">
                  <Sparkles className="w-4 h-4" />
                  <h2 className="text-[11px] font-bold uppercase tracking-[0.2em]">Insights</h2>
                </div>

                <div className="space-y-10 pb-16">
                  {displayStructured.tasks.length > 0 && (
                    <section className="space-y-4">
                      <div className="flex items-center gap-2 text-primary/70">
                        <CheckCircle2 className="w-4 h-4" />
                        <h3 className="text-sm font-bold uppercase tracking-tight">Intentions</h3>
                      </div>
                      <ul className="space-y-3">
                        {displayStructured.tasks.map((task, i) => (
                          <li key={i} className="text-base text-foreground/70 leading-relaxed pl-6 relative before:absolute before:left-1 before:top-[10px] before:w-1.5 before:h-1.5 before:bg-primary/20 before:rounded-full">
                            {task}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {displayStructured.ideas.length > 0 && (
                    <section className="space-y-4">
                      <div className="flex items-center gap-2 text-amber-600/70">
                        <Lightbulb className="w-4 h-4" />
                        <h3 className="text-sm font-bold uppercase tracking-tight">Sparks</h3>
                      </div>
                      <ul className="space-y-3">
                        {displayStructured.ideas.map((idea, i) => (
                          <li key={i} className="text-base text-foreground/70 leading-relaxed pl-6 relative before:absolute before:left-1 before:top-[10px] before:w-1.5 before:h-1.5 before:bg-amber-400/20 before:rounded-full">
                            {idea}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                </div>
              </div>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}