"use client"

import { useState } from 'react';
import { useNotes } from '@/hooks/use-notes';
import { NoteCard } from '@/components/NoteCard';
import { NoteEditor } from '@/components/NoteEditor';
import { Plus, NotebookPen } from 'lucide-react';
import { Note } from '@/lib/notes';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const { notes, isLoading, createNote, updateNote, deleteNote, getNoteById } = useNotes();
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const handleNewNote = () => {
    const newNote = createNote();
    setActiveNoteId(newNote.id);
    setIsCreatingNew(true);
  };

  const handleOpenNote = (id: string) => {
    setActiveNoteId(id);
    setIsCreatingNew(false);
  };

  const activeNote = activeNoteId 
    ? (getNoteById(activeNoteId) || (isCreatingNew ? { id: activeNoteId, content: '', createdAt: Date.now(), updatedAt: Date.now() } as Note : null)) 
    : null;

  return (
    <main className="min-h-screen max-w-2xl mx-auto px-6 py-12 relative flex flex-col gap-10">
      {/* Header */}
      <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-top-4 duration-500">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
            <NotebookPen className="text-white w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">NeuroNote</h1>
        </div>
        <p className="text-muted-foreground font-medium text-sm">Organize your sparks of intuition.</p>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="w-full h-32 rounded-2xl" />
            ))}
          </div>
        ) : notes.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 animate-in fade-in duration-500 delay-150">
            {notes.map((note) => (
              <NoteCard 
                key={note.id} 
                note={note} 
                onClick={handleOpenNote}
                onDelete={deleteNote}
              />
            ))}
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-4 animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mb-6">
              <Plus className="text-primary/40 w-10 h-10" />
            </div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Start capturing your thoughts</h2>
            <p className="text-muted-foreground max-w-[240px] leading-relaxed">
              Tap <span className="text-primary font-bold">+</span> to create your first note.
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
          onBack={() => {
            setActiveNoteId(null);
            setIsCreatingNew(false);
          }}
        />
      )}
    </main>
  );
}