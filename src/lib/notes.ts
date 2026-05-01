export interface Note {
  id: string;
  content: string;
  createdAt: number;
  updatedAt: number;
}

const STORAGE_KEY = 'neuronote_data';

/**
 * Retrieves notes from localStorage. Returns an empty array if none found or during SSR.
 */
export function getLocalNotes(): Note[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    return JSON.parse(stored);
  } catch (error) {
    console.error('Failed to parse notes from storage:', error);
    return [];
  }
}

/**
 * Saves the provided notes array to localStorage.
 */
export function saveLocalNotes(notes: Note[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

/**
 * Generates a reasonably unique ID for notes.
 */
export function generateId(): string {
  return crypto.randomUUID();
}
