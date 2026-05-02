/**
 * @fileOverview Local Habit Tracking Service
 * 
 * Tracks basic usage statistics locally to power re-engagement 
 * and habit-forming UI messages.
 */

export interface HabitStats {
  totalNotesCreated: number;
  lastOpenedAt: number;
  notesThisWeek: number;
  hasSeenFTUE: boolean;
  streakDays: number;
}

const HABIT_STORAGE_KEY = 'neuronote_habit_stats';

export const habitService = {
  getStats(): HabitStats {
    if (typeof window === 'undefined') {
      return { totalNotesCreated: 0, lastOpenedAt: Date.now(), notesThisWeek: 0, hasSeenFTUE: false, streakDays: 0 };
    }
    const stored = localStorage.getItem(HABIT_STORAGE_KEY);
    if (!stored) {
      return { totalNotesCreated: 0, lastOpenedAt: Date.now(), notesThisWeek: 0, hasSeenFTUE: false, streakDays: 0 };
    }
    try {
      return JSON.parse(stored);
    } catch {
      return { totalNotesCreated: 0, lastOpenedAt: Date.now(), notesThisWeek: 0, hasSeenFTUE: false, streakDays: 0 };
    }
  },

  updateOnOpen(): HabitStats {
    const stats = this.getStats();
    const now = Date.now();
    
    // Simple logic to check if it's a new day for streak (future use)
    const lastDate = new Date(stats.lastOpenedAt).toDateString();
    const today = new Date(now).toDateString();
    
    const updated = {
      ...stats,
      lastOpenedAt: now,
    };
    
    this.save(updated);
    return updated;
  },

  incrementNoteCount(): HabitStats {
    const stats = this.getStats();
    const updated = {
      ...stats,
      totalNotesCreated: stats.totalNotesCreated + 1,
      notesThisWeek: stats.notesThisWeek + 1,
    };
    this.save(updated);
    return updated;
  },

  markFTUESeen(): void {
    const stats = this.getStats();
    this.save({ ...stats, hasSeenFTUE: true });
  },

  save(stats: HabitStats): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(HABIT_STORAGE_KEY, JSON.stringify(stats));
  }
};
