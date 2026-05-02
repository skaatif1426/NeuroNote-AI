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
    // Only save if content changed or we have new AI data
    if (trimmed !== lastSavedContent.current || aiData) {
      setIsSaving(true);
      onSave(initialNote.id, newContent, aiData);
      lastSavedContent.current = newContent;
      setIsSaving(false);
      setShowSaved(true);
      // Brief visibility for the "Saved" indicator
      setTimeout(() => setShowSaved(false), 1500);
    }
  }, [initialNote.id, onSave]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setContent(value);

    // If they edit an AI-enhanced note, revert to standard mode until re-enhanced
    if (currentAiData.aiEnhanced) {
      setCurrentAiData(prev => ({ ...prev, aiEnhanced: false }));
    }

    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      triggerSave(value);
    }, 800);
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
        title: "Enhancement Complete",
        description: "AI has organized your thoughts.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Enhancement Failed",
        description: "AI enhancement is unavailable right now. Your note is still saved locally.",
      });
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleBack = () => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    // Final save check before navigating away
    if (content !== lastSavedContent.current) {
      onSave(initialNote.id, content, currentAiData.aiEnhanced ? currentAiData : undefined);
    }
    onBack();
  };

  const handleShare = () => {
    if (!content.trim()) return;
    const currentNote: Note = {
      ...initialNote,
      content,
      summary: currentAiData.summary || initialNote.summary,
      structured: displayStructured,
      tags: currentAiData.tags || initialNote.tags,
      updatedAt: Date.now(),
      syncStatus: 'local'
    };
    shareNote(currentNote);
  };

  const handleCopy = async () => {
    if (!content.trim()) return;
    const success = await copyToClipboard(content);
    if (success) {
      toast({
        title: "Copied",
        description: "Note content copied to clipboard.",
      });
    }
  };

  const handleExport = () => {
    if (!content.trim()) return;
    const currentNote: Note = {
      ...initialNote,
      content,
      summary: currentAiData.summary || initialNote.summary,
      structured: displayStructured,
      tags: currentAiData.tags || initialNote.tags,
      updatedAt: Date.now(),
      syncStatus: 'local'
    };
    downloadAsTxt(currentNote);
  };

  const hasAnyStructure = displayStructured.tasks.length > 0 || 
                          displayStructured.ideas.length > 0 || 
                          displayStructured.expenses.length > 0 || 
                          displayStructured.important.length > 0;

  return (
    <div className="fixed inset-0 z-50 bg-background flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300">
      <header className="flex items-center justify-between px-4 py-3 border-b border-border/10 bg-background/80 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-1">
          <button 
            onClick={handleBack}
            className="p-2 -ml-2 rounded-full hover:bg-secondary active:scale-90 transition-all text-primary"
            aria-label="Back to notes"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="flex items-center gap-0.5">
            <button 
              onClick={handleCopy}
              disabled={!content.trim()}
              className="p-2 rounded-full hover:bg-secondary active:scale-90 transition-all text-muted-foreground disabled:opacity-20"
              title="Copy text"
            >
              <Copy className="w-4 h-4" />
            </button>
            <button 
              onClick={handleShare}
              disabled={!content.trim()}
              className="p-2 rounded-full hover:bg-secondary active:scale-90 transition-all text-muted-foreground disabled:opacity-20"
              title="Share note"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button 
              onClick={handleExport}
              disabled={!content.trim()}
              className="p-2 rounded-full hover:bg-secondary active:scale-90 transition-all text-muted-foreground disabled:opacity-20"
              title="Export as TXT"
            >
              <FileDown className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-2 h-8">
          {currentAiData.aiEnhanced && (
            <div className="flex items-center gap-1.5 px-3 py-1 bg-accent/10 text-accent rounded-full border border-accent/20">
              <Sparkles className="w-3 h-3" />
              <span className="text-[10px] font-bold uppercase tracking-wider">AI Enhanced</span>
            </div>
          )}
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

        <aside className="w-full md:w-80 border-t md:border-t-0 md:border-l border-border/10 bg-secondary/20 backdrop-blur-sm p-6 overflow-y-auto max-h-[45vh] md:max-h-full">
          <div className="flex flex-col gap-6">
            <button
              onClick={handleEnhanceWithAI}
              disabled={isEnhancing || !content.trim()}
              className={cn(
                "w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-all duration-300",
                isEnhancing 
                  ? "bg-secondary text-muted-foreground" 
                  : "bg-primary text-white shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 disabled:opacity-50"
              )}
            >
              {isEnhancing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Enhancing...
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4" />
                  Enhance with AI
                </>
              )}
            </button>

            {currentAiData.tags && currentAiData.tags.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-muted-foreground/50">
                  <Tag className="w-3.5 h-3.5" />
                  <h3 className="text-[10px] font-bold uppercase tracking-widest">Tags</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {currentAiData.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 bg-background rounded-full border text-[10px] font-bold text-muted-foreground/70 uppercase">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {hasAnyStructure && (
              <div className="space-y-8 animate-in fade-in duration-500">
                <div className="flex items-center gap-2 text-primary/60">
                  <Sparkles className="w-4 h-4" />
                  <h2 className="text-[10px] font-bold uppercase tracking-widest">Smart Structure</h2>
                </div>

                <div className="space-y-8 pb-10">
                  {displayStructured.tasks.length > 0 && (
                    <section className="space-y-3">
                      <div className="flex items-center gap-2 text-primary">
                        <CheckCircle2 className="w-4 h-4" />
                        <h3 className="text-sm font-bold uppercase tracking-tight">Tasks</h3>
                      </div>
                      <ul className="space-y-2">
                        {displayStructured.tasks.map((task, i) => (
                          <li key={i} className="text-sm text-foreground/80 leading-relaxed pl-6 relative before:absolute before:left-1 before:top-2 before:w-1.5 before:h-1.5 before:bg-primary/40 before:rounded-full">
                            {task}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {displayStructured.expenses.length > 0 && (
                    <section className="space-y-3">
                      <div className="flex items-center gap-2 text-emerald-600">
                        <Banknote className="w-4 h-4" />
                        <h3 className="text-sm font-bold uppercase tracking-tight">Expenses</h3>
                      </div>
                      <ul className="space-y-2">
                        {displayStructured.expenses.map((expense, i) => (
                          <li key={i} className="text-sm text-foreground/80 leading-relaxed pl-6 relative before:absolute before:left-1 before:top-2 before:w-1.5 before:h-1.5 before:bg-emerald-400 before:rounded-full">
                            {expense}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {displayStructured.ideas.length > 0 && (
                    <section className="space-y-3">
                      <div className="flex items-center gap-2 text-amber-600">
                        <Lightbulb className="w-4 h-4" />
                        <h3 className="text-sm font-bold uppercase tracking-tight">Ideas</h3>
                      </div>
                      <ul className="space-y-2">
                        {displayStructured.ideas.map((idea, i) => (
                          <li key={i} className="text-sm text-foreground/80 leading-relaxed pl-6 relative before:absolute before:left-1 before:top-2 before:w-1.5 before:h-1.5 before:bg-amber-400 before:rounded-full">
                            {idea}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {displayStructured.important.length > 0 && (
                    <section className="space-y-3">
                      <div className="flex items-center gap-2 text-rose-600">
                        <AlertCircle className="w-4 h-4" />
                        <h3 className="text-sm font-bold uppercase tracking-tight">Important</h3>
                      </div>
                      <ul className="space-y-2">
                        {displayStructured.important.map((imp, i) => (
                          <li key={i} className="text-sm text-foreground/80 leading-relaxed pl-6 relative before:absolute before:left-1 before:top-2 before:w-1.5 before:h-1.5 before:bg-rose-400 before:rounded-full">
                            {imp}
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
