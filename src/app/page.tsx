"use client"

import { useState, useMemo, useCallback, useEffect } from 'react';
import { useNotes } from '@/hooks/use-notes';
import { NoteCard } from '@/components/NoteCard';
import { NoteEditor } from '@/components/NoteEditor';
import { InsightsPanel } from '@/components/InsightsPanel';
import { ProfileView } from '@/components/ProfileView';
import { Plus, NotebookPen, Search, X, User, StickyNote, Sparkles } from 'lucide-react';
import { Note } from '@/lib/notes';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { habitService, HabitStats } from '@/lib/habit-service';
import { Button } from '@/components/ui/button';

type ViewTab = 'notes' | 'profile';

export default function Home() {
  const { notes, isLoading, createNote, updateNote, deleteNote, getNoteById } = useNotes();
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<ViewTab>('notes');
  const [showFTUE, setShowFTUE] = useState(false);
  const [habitStats, setHabitStats] = useState<HabitStats | null>(null);

  useEffect(() => {
    const stats = habitService.updateOnOpen();
    setHabitStats(stats);
    if (!stats.hasSeenFTUE && notes.length === 0) {
      setShowFTUE(true);
    }
  }, [notes.length]);

  const filteredNotes = useMemo(() => {
    if (!searchQuery.trim()) return notes;
    
    const query = searchQuery.toLowerCase();
    return notes.filter((note) => {
      const content = note.content.toLowerCase();
      const summary = (note.summary || '').toLowerCase();
      const tasks = note.structured.tasks.join(' ').toLowerCase();
      const ideas = note.structured.ideas.join(' ').toLowerCase();
      const expenses = note.structured.expenses.join(' ').toLowerCase();
      const important = note.structured.important.join(' ').toLowerCase();
      const tags = (note.tags || []).join(' ').toLowerCase();

      return (
        content.includes(query) ||
        summary.includes(query) ||
        tasks.includes(query) ||
        ideas.includes(query) ||
        expenses.includes(query) ||
        important.includes(query) ||
        tags.includes(query)
      );
    });
  }, [notes, searchQuery]);

  const handleNewNote = useCallback(() => {
    const newNote = createNote();
    setActiveNote(newNote);
    if (showFTUE) {
      setShowFTUE(false);
      habitService.markFTUESeen();
    }
  }, [createNote, showFTUE]);

  const handleOpenNote = useCallback((id: string) => {
    const note = getNoteById(id);
    if (note) {
      setActiveNote(note);
    }
  }, [getNoteById]);

  const handleCloseEditor = useCallback(() => {
    setActiveNote(null);
  }, []);

  const clearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  const reengagementMessage = useMemo(() => {
    if (!habitStats) return "A quiet space for your mind.";
    
    const oneDayInMs = 24 * 60 * 60 * 1000;
    const isInactive = Date.now() - habitStats.lastOpenedAt > oneDayInMs;
    
    if (isInactive) return "Got something on your mind?";
    if (habitStats.totalNotesCreated >= 3) return "You’re building a thinking habit.";
    return "Keep going.";
  }, [habitStats]);

  const emptyStateContent = useMemo(() => {
    if (notes.length === 0) {
      return {
        title: "Your mind is clear",
        subtitle: "Start with anything — a thought, a task, or an idea."
      };
    }
    return {
      title: "No matching thoughts",
      subtitle: "Try looking for something else?"
    };
  }, [notes.length]);

  return (
    <main className="min-h-screen max-w-2xl mx-auto px-6 pt-16 pb-36 relative flex flex-col gap-12 bg-background">
      {/* FTUE Overlay */}
      {showFTUE && (
        <div className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex flex-col items-center justify-center p-12 text-center animate-in fade-in duration-700">
          <div className="w-20 h-20 bg-primary rounded-[2rem] rotate-6 flex items-center justify-center shadow-2xl shadow-primary/20 mb-10">
            <NotebookPen className="text-white w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-4">
            Write anything. We’ll help you make sense of it.
          </h2>
          <p className="text-lg text-muted-foreground mb-12 italic">
            No setup. Just start.
          </p>
          <Button 
            onClick={handleNewNote}
            className="w-full max-w-xs py-8 rounded-[2rem] text-lg font-bold shadow-xl shadow-primary/20"
          >
            Start writing
          </Button>
        </div>
      )}

      {/* Header Area */}
      {activeTab === 'notes' && (
        <div className="flex flex-col gap-8 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary rounded-2xl rotate-3 flex items-center justify-center shadow-xl shadow-primary/10 transition-transform hover:rotate-0">
                <NotebookPen className="text-white w-6 h-6" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">NeuroNote AI</h1>
            </div>
            <p className="text-muted-foreground font-medium text-sm ml-1 opacity-70 italic">
              {reengagementMessage}
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50 group-focus-within:text-primary transition-colors" />
            <Input
              type="text"
              placeholder="Find a thought..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-11 pr-10 py-7 bg-card border-border/40 rounded-[1.5rem] focus:ring-primary/5 transition-all text-base placeholder:text-muted-foreground/30 font-medium note-card-shadow"
            />
            {searchQuery && (
              <button 
                onClick={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-secondary text-muted-foreground/50"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col gap-10">
        {activeTab === 'notes' ? (
          <>
            {!isLoading && notes.length > 0 && (
              <div className="animate-in fade-in duration-700 delay-200">
                <InsightsPanel notes={notes} />
              </div>
            )}

            {isLoading ? (
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="w-full h-40 rounded-[2rem]" />
                ))}
              </div>
            ) : filteredNotes.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 animate-in fade-in duration-700 delay-300">
                {filteredNotes.map((note) => (
                  <NoteCard 
                    key={note.id} 
                    note={note} 
                    onClick={handleOpenNote}
                    onDelete={deleteNote}
                  />
                ))}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-center px-8 animate-in zoom-in-95 duration-700 py-24 opacity-80">
                <div className="w-24 h-24 bg-secondary/50 rounded-full flex items-center justify-center mb-8">
                  <StickyNote className="text-primary/20 w-12 h-12" />
                </div>
                <h2 className="text-2xl font-semibold text-foreground mb-3">
                  {emptyStateContent.title}
                </h2>
                <p className="text-muted-foreground max-w-[280px] leading-relaxed text-base italic">
                  {emptyStateContent.subtitle}
                </p>
              </div>
            )}
          </>
        ) : (
          <ProfileView />
        )}
      </div>

      {/* FAB */}
      {activeTab === 'notes' && !activeNote && (
        <button
          onClick={handleNewNote}
          className="fixed bottom-32 right-8 md:right-[calc(50vw-18rem)] w-16 h-16 bg-primary text-primary-foreground rounded-[2rem] flex items-center justify-center shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all duration-300 z-40 group soft-press"
          aria-label="Start writing"
        >
          <Plus className="w-9 h-9 group-hover:rotate-90 transition-transform duration-500" />
        </button>
      )}

      {/* Navigation */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[calc(100%-4rem)] max-w-sm bg-card/80 backdrop-blur-2xl border border-white/20 rounded-[3rem] p-2.5 flex items-center gap-2 shadow-2xl z-50">
        <button
          onClick={() => setActiveTab('notes')}
          className={cn(
            "flex-1 flex flex-col items-center justify-center gap-1.5 py-4 rounded-[2.5rem] transition-all duration-500",
            activeTab === 'notes' ? "bg-primary text-white shadow-xl shadow-primary/20" : "text-muted-foreground/60 hover:bg-secondary/40"
          )}
        >
          <StickyNote className="w-5 h-5" />
          <span className="text-[11px] font-bold uppercase tracking-widest">Notes</span>
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={cn(
            "flex-1 flex flex-col items-center justify-center gap-1.5 py-4 rounded-[2.5rem] transition-all duration-500",
            activeTab === 'profile' ? "bg-primary text-white shadow-xl shadow-primary/20" : "text-muted-foreground/60 hover:bg-secondary/40"
          )}
        >
          <User className="w-5 h-5" />
          <span className="text-[11px] font-bold uppercase tracking-widest">Account</span>
        </button>
      </nav>

      {/* Editor Overlay */}
      {activeNote && (
        <NoteEditor
          initialNote={activeNote}
          onSave={updateNote}
          onBack={handleCloseEditor}
        />
      )}
      
      <Toaster />
    </main>
  );
}
