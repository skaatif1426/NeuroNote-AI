"use client"

import { useState, useEffect, useCallback } from 'react';
import { Note, getLocalNotes, saveLocalNotes, generateId } from '@/lib/notes';
import { extractStructure } from '@/lib/extractor';
import { generateSummary } from '@/lib/summarizer';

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
      summary: '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      structured: { tasks: [], ideas: [], expenses: [], important: [] }
    };
    return newNote;
  }, []);

  const updateNote = useCallback((id: string, content: string) => {
    setNotes((prev) => {
      const trimmedContent = content.trim();
      const existingNoteIndex = prev.findIndex(n => n.id === id);
      const structured = extractStructure(content);
      const summary = generateSummary(content);
      
      let newNotes: Note[];

      if (trimmedContent === '') {
        // Automatically discard blank notes
        newNotes = prev.filter(n => n.id !== id);
      } else if (existingNoteIndex > -1) {
        const updatedNote = { 
          ...prev[existingNoteIndex], 
          content, 
          summary,
          structured,
          updatedAt: Date.now() 
        };
        const others = prev.filter(n => n.id !== id);
        newNotes = [updatedNote, ...others];
      } else {
        const newNote: Note = {
          id,
          content,
          summary,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          structured
        };
        newNotes = [newNote, ...prev];
      }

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