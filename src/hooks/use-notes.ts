"use client"

import { useState, useEffect, useCallback } from 'react';
import { Note } from '@/lib/notes';
import { noteService } from '@/lib/note-service';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initial load from service
  useEffect(() => {
    noteService.getNotes().then(loaded => {
      setNotes(loaded);
      setIsLoading(false);
    });
  }, []);

  const createNote = useCallback(() => {
    return noteService.createEmptyNote();
  }, []);

  const updateNote = useCallback(async (id: string, content: string, aiData?: Partial<Note>) => {
    const updated = await noteService.saveNote(id, content, aiData);
    setNotes(updated);
  }, []);

  const deleteNote = useCallback(async (id: string) => {
    const updated = await noteService.deleteNote(id);
    setNotes(updated);
  }, []);

  const getNoteById = useCallback((id: string) => {
    return notes.find(n => n.id === id);
  }, [notes]);

  return {
    notes,
    isLoading,
    createNote,
    updateNote,
    deleteNote,
    getNoteById
  };
}
