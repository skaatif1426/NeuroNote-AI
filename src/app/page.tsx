"use client"

import { useState, useMemo } from 'react';
import { useNotes } from '@/hooks/use-notes';
import { NoteCard } from '@/components/NoteCard';
import { NoteEditor } from '@/components/NoteEditor';
import { InsightsPanel } from '@/components/InsightsPanel';
import { Plus, NotebookPen, Search, X } from 'lucide-react';
import { Note } from '@/lib/notes';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';

export default function Home() {
  const { notes, isLoading, createNote, updateNote, deleteNote, getNoteById } = useNotes();
  const [activeNote, setActiveNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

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

      const matchesIntent = (
        (query.includes('task') && note.structured.tasks.length > 0) ||
        (query.includes('idea') && note.structured.ideas.length > 0) ||
        (query.includes('money') && note.structured.expenses.length > 0) ||
        (query.includes('important') && note.structured.important.length > 0)
      );

      return (
        content.includes(query) ||
        summary.includes(query) ||
        tasks.includes(query) ||
        ideas.includes(query) ||
        expenses.includes(query) ||
        important.includes(query) ||
        matchesIntent
      );
    });
  }, [notes, searchQuery]);

  const handleNewNote = () => {
    const newNote = createNote();
    setActiveNote(newNote);
  };

  const handleOpenNote = (id: string) => {
    const note = getNoteById(id);
    if (note) {
      setActiveNote(note);
    }
  };

  const handleCloseEditor = () => {
    setActiveNote(null);
  };

  return (
    <main className="min-h-screen max-w-2xl mx-auto px-6 py-12 relative flex flex-col gap-10">
      {/* Header */}
      <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-top-4 duration-500">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <NotebookPen className="text-white w-6 h-6" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">NeuroNote</h1>
          </div>
          <p className="text-muted-foreground font-medium text-sm">Organize your sparks of intuition.</p>
        </div>

        {/* Search Bar */}
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input
            type="text"
            placeholder="Search notes, tasks, or ideas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-11 pr-10 py-6 bg-card border-border/50 rounded-2xl focus:ring-primary/20 transition-all text-base placeholder:text-muted-foreground/50"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-secondary text-muted-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col gap-8">
        {!isLoading && notes.length > 0 && (
          <div className="animate-in fade-in duration-500 delay-100">
            <InsightsPanel notes={notes} />
          </div>
        )}

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="w-full h-32 rounded-2xl" />
            ))}
          </div>
        ) : filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 animate-in fade-in duration-500 delay-150">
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
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4 animate-in zoom-in-95 duration-500 py-20">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-6">
              <Plus className="text-primary/40 w-10 h-10" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">
              {searchQuery ? "No matching notes found" : "Start capturing your thoughts"}
            </h2>
            <p className="text-muted-foreground max-w-[240px] leading-relaxed">
              {searchQuery ? "Try a different search term." : "Tap + to create your first note."}
            </p>
          </div>
        )}
      </div>

      {/* FAB */}
      <button
        onClick={handleNewNote}
        className="fixed bottom-10 right-6 md:right-[calc(50vw-18rem)] w-14 h-14 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center shadow-xl shadow-primary/30 hover:scale-110 active:scale-95 transition-all duration-200 z-40 group"
        aria-label="Create new note"
      >
        <Plus className="w-8 h-8 group-hover:rotate-90 transition-transform duration-300" />
      </button>

      {/* Editor Overlay */}
      {activeNote && (
        <NoteEditor
          initialNote={activeNote}
          onSave={updateNote}
          onBack={handleCloseEditor}
        />
      )}
    </main>
  );
}
