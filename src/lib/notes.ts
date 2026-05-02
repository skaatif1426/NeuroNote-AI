export type SyncStatus = 'local' | 'pending' | 'synced' | 'failed';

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
  tags?: string[];
  aiEnhanced?: boolean;
  syncStatus: SyncStatus;
}

const STORAGE_KEY = 'neuronote_data';

/**
 * Retrieves notes from localStorage. Returns an empty array if none found or during SSR.
 * Includes robust migration logic for older note versions and corrupted data.
 */
export function getLocalNotes(): Note[] {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return [];
  try {
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    
    return parsed.map((note: any) => ({
      ...note,
      id: note.id || crypto.randomUUID(),
      content: note.content || '',
      summary: note.summary || '',
      createdAt: typeof note.createdAt === 'number' ? note.createdAt : Date.now(),
      updatedAt: typeof note.updatedAt === 'number' ? note.updatedAt : Date.now(),
      structured: {
        tasks: Array.isArray(note.structured?.tasks) ? note.structured.tasks : [],
        ideas: Array.isArray(note.structured?.ideas) ? note.structured.ideas : [],
        expenses: Array.isArray(note.structured?.expenses) ? note.structured.expenses : [],
        important: Array.isArray(note.structured?.important) ? note.structured.important : [],
      },
      tags: Array.isArray(note.tags) ? note.tags : [],
      aiEnhanced: !!note.aiEnhanced,
      syncStatus: (['local', 'pending', 'synced', 'failed'].includes(note.syncStatus)) ? note.syncStatus : 'local'
    }));
  } catch (error) {
    // Graceful recovery from corrupted JSON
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
