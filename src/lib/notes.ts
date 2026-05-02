export interface StructuredData {
  tasks: string[];
  ideas: string[];
  expenses: string[];
  important: string[];
}

export interface Note {
  id: string;
  content: string;
  summary: string;
  createdAt: number;
  updatedAt: number;
  structured: StructuredData;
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
    const parsed = JSON.parse(stored);
    // Ensure back-compatibility for all fields and handle potential corrupted array
    if (!Array.isArray(parsed)) return [];
    
    return parsed.map((note: any) => ({
      ...note,
      id: note.id || generateId(),
      content: note.content || '',
      summary: note.summary || '',
      createdAt: note.createdAt || Date.now(),
      updatedAt: note.updatedAt || Date.now(),
      structured: note.structured || { tasks: [], ideas: [], expenses: [], important: [] }
    }));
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