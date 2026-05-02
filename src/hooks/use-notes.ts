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
      structured: { tasks: [], ideas: [], expenses: [], important: [] },
      tags: [],
      aiEnhanced: false
    };
    return newNote;
  }, []);

  const updateNote = useCallback((id: string, content: string, aiData?: Partial<Note>) => {
    setNotes((prev) => {
      const trimmedContent = content.trim();
      const existingNoteIndex = prev.findIndex(n => n.id === id);
      
      // If we have AI data, we use it. Otherwise, we use rule-based logic.
      const structured = aiData?.structured || extractStructure(content);
      const summary = aiData?.summary || generateSummary(content);
      const tags = aiData?.tags || (existingNoteIndex > -1 ? prev[existingNoteIndex].tags : []);
      const aiEnhanced = aiData?.aiEnhanced ?? (existingNoteIndex > -1 ? prev[existingNoteIndex].aiEnhanced : false);
      
      let newNotes: Note[];

      if (trimmedContent === '' && !aiData) {
        newNotes = prev.filter(n => n.id !== id);
      } else if (existingNoteIndex > -1) {
        const updatedNote = { 
          ...prev[existingNoteIndex], 
          content, 
          summary,
          structured,
          tags,
          aiEnhanced,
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
          structured,
          tags,
          aiEnhanced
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
