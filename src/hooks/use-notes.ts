"use client"

import { useState, useEffect, useCallback } from 'react';
import { Note, getLocalNotes, saveLocalNotes, generateId } from '@/lib/notes';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);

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
    // Note: We don't save empty notes to localStorage immediately 
    // to satisfy the requirement: "Empty notes are not saved as blank cards unless content has been typed."
    return newNote;
  }, []);

  const updateNote = useCallback((id: string, content: string) => {
    setNotes((prev) => {
      const existing = prev.find(n => n.id === id);
      const otherNotes = prev.filter(n => n.id !== id);
      
      const updatedNote: Note = existing 
        ? { ...existing, content, updatedAt: Date.now() }
        : { id, content, createdAt: Date.now(), updatedAt: Date.now() };

      // Filter out empty notes if they were somehow stored
      const newNotes = [updatedNote, ...otherNotes]
        .filter(n => n.content.trim() !== '')
        .sort((a, b) => b.updatedAt - a.updatedAt);
        
      saveLocalNotes(newNotes);
      return newNotes;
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