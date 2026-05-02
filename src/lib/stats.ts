import { Note } from './notes';

export interface NoteStats {
  totalNotes: number;
  totalTasks: number;
  totalIdeas: number;
  totalExpenses: number;
  totalImportant: number;
  dominantType: string;
}

/**
 * Calculates aggregate statistics from the user's collection of notes.
 */
export function calculateNoteStats(notes: Note[]): NoteStats {
  const counts = notes.reduce(
    (acc, note) => {
      acc.totalNotes += 1;
      acc.totalTasks += note.structured.tasks.length;
      acc.totalIdeas += note.structured.ideas.length;
      acc.totalExpenses += note.structured.expenses.length;
      acc.totalImportant += note.structured.important.length;
      return acc;
    },
    {
      totalNotes: 0,
      totalTasks: 0,
      totalIdeas: 0,
      totalExpenses: 0,
      totalImportant: 0,
    }
  );

  // Determine dominant type
  const types = [
    { name: 'Intentions', count: counts.totalTasks },
    { name: 'Sparks', count: counts.totalIdeas },
    { name: 'Flow', count: counts.totalExpenses },
    { name: 'Critical', count: counts.totalImportant },
  ];
  
  const dominant = types.sort((a, b) => b.count - a.count)[0];
  const dominantType = dominant.count > 0 ? dominant.name : 'Thinking';

  return {
    ...counts,
    dominantType
  };
}
