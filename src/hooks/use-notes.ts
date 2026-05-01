"use client"

import { useState, useEffect, useCallback } from 'react';
import { Note, getLocalNotes, saveLocalNotes, generateId } from '@/lib/notes';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initial load from storage
  useEffect(() => {
    const loaded = getLocalNotes();
    setNotes(loaded.sort((a, b) => b.updatedAt - a.updatedAt));
    setIsLoading(false);
  }, []);

  const createNote = useCallback(() => {
    const newNote: Note = {
      id: generateId(),
      content: '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    return newNote;
  }, []);

  const updateNote = useCallback((id: string, content: string) => {
    setNotes((prev) => {
      const trimmedContent = content.trim();
      const existingNoteIndex = prev.findIndex(n => n.id === id);
      
      let newNotes: Note[];

      if (trimmedContent === '') {
        // If content is empty, ensure it's removed from the list
        newNotes = prev.filter(n => n.id !== id);
      } else if (existingNoteIndex > -1) {
        // Update existing note
        const updatedNote = { 
          ...prev[existingNoteIndex], 
          content, 
          updatedAt: Date.now() 
        };
        const others = prev.filter(n => n.id !== id);
        newNotes = [updatedNote, ...others];
      } else {
        // Create new note entry
        const newNote: Note = {
          id,
          content,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        };
        newNotes = [newNote, ...prev];
      }

      // Maintain newest-first order
      const sortedNotes = [...newNotes].sort((a, b) => b.updatedAt - a.updatedAt);
      saveLocalNotes(sortedNotes);
      return sortedNotes;
    });
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => {
      const filtered = prev.filter((n) => n.id !== id);
      saveLocalNotes(filtered);
      return filtered;
    });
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
