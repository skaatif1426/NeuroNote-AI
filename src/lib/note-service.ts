/**
 * @fileOverview Note Service Layer
 * 
 * This service encapsulates all persistence logic for notes.
 * Currently, it uses localStorage (offline-first). 
 * It is designed to be easily connected to Firestore in the future.
 */

import { Note, getLocalNotes, saveLocalNotes, generateId } from './notes';
import { extractStructure } from './extractor';
import { generateSummary } from './summarizer';

export const noteService = {
  /**
   * Fetch all notes from storage
   */
  async getNotes(): Promise<Note[]> {
    // Simulate network delay for future backend readiness
    return getLocalNotes().sort((a, b) => b.updatedAt - a.updatedAt);
  },

  /**
   * Create a fresh note object
   */
  createEmptyNote(): Note {
    return {
      id: generateId(),
      content: '',
      summary: '',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      structured: { tasks: [], ideas: [], expenses: [], important: [] },
      tags: [],
      aiEnhanced: false,
      syncStatus: 'local'
    };
  },

  /**
   * Persists a note update. 
   * If AI data is provided, it takes precedence.
   */
  async saveNote(id: string, content: string, aiData?: Partial<Note>): Promise<Note[]> {
    const allNotes = getLocalNotes();
    const existingIndex = allNotes.findIndex(n => n.id === id);
    const trimmedContent = content.trim();

    // Determine structured data and summary
    const structured = aiData?.structured || extractStructure(content);
    const summary = aiData?.summary || generateSummary(content);
    const tags = aiData?.tags || (existingIndex > -1 ? allNotes[existingIndex].tags : []);
    const aiEnhanced = aiData?.aiEnhanced ?? (existingIndex > -1 ? allNotes[existingIndex].aiEnhanced : false);

    let updatedNotes: Note[];

    if (trimmedContent === '' && !aiData) {
      // Discard empty note if it exists
      updatedNotes = allNotes.filter(n => n.id !== id);
    } else if (existingIndex > -1) {
      // Update existing
      const updatedNote: Note = {
        ...allNotes[existingIndex],
        content,
        summary,
        structured,
        tags,
        aiEnhanced,
        updatedAt: Date.now(),
        syncStatus: 'local' // Set to local until cloud sync logic is implemented
      };
      updatedNotes = [updatedNote, ...allNotes.filter(n => n.id !== id)];
    } else {
      // Create new
      const newNote: Note = {
        id,
        content,
        summary,
        createdAt: Date.now(),
        updatedAt: Date.now(),
        structured,
        tags,
        aiEnhanced,
        syncStatus: 'local'
      };
      updatedNotes = [newNote, ...allNotes];
    }

    const sorted = updatedNotes.sort((a, b) => b.updatedAt - a.updatedAt);
    saveLocalNotes(sorted);
    return sorted;
  },

  /**
   * Delete a note by ID
   */
  async deleteNote(id: string): Promise<Note[]> {
    const filtered = getLocalNotes().filter(n => n.id !== id);
    saveLocalNotes(filtered);
    return filtered.sort((a, b) => b.updatedAt - a.updatedAt);
  },

  /**
   * Purge all local data
   */
  async clearAllNotes(): Promise<Note[]> {
    saveLocalNotes([]);
    return [];
  }
};
