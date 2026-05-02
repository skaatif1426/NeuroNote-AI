/**
 * @fileOverview Mock Authentication Service
 * 
 * This service provides a backend-ready interface for authentication logic.
 * Currently, it uses localStorage to simulate a persistent user session.
 * Real Firebase/Auth integration can replace this logic in the future.
 */

export interface MockUser {
  id: string;
  email: string;
  createdAt: number;
}

const AUTH_STORAGE_KEY = 'neuronote_mock_user';

export const authService = {
  /**
   * Mock Sign In
   */
  async signIn(email: string, password: string): Promise<MockUser> {
    if (!email || !password) {
      throw new Error('Email and password are required.');
    }
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const user: MockUser = {
      id: 'mock-user-123',
      email,
      createdAt: Date.now(),
    };
    
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  /**
   * Mock Sign Up
   */
  async signUp(email: string, password: string): Promise<MockUser> {
    if (!email || !password) {
      throw new Error('Email and password are required.');
    }
    
    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters.');
    }

    await new Promise(resolve => setTimeout(resolve, 800));
    
    const user: MockUser = {
      id: 'mock-user-' + Math.random().toString(36).substr(2, 9),
      email,
      createdAt: Date.now(),
    };
    
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    return user;
  },

  /**
   * Mock Sign Out
   */
  async signOut(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 400));
    localStorage.removeItem(AUTH_STORAGE_KEY);
  },

  /**
   * Mock Password Reset
   */
  async resetPassword(email: string): Promise<void> {
    if (!email) throw new Error('Email is required.');
    await new Promise(resolve => setTimeout(resolve, 600));
    // In a real app, this would trigger a backend email
  },

  /**
   * Get Current Mock User
   */
  getCurrentUser(): MockUser | null {
    if (typeof window === 'undefined') return null;
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!stored) return null;
    try {
      return JSON.parse(stored);
    } catch {
      return null;
    }
  }
};
