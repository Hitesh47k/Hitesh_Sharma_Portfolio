import { create } from 'zustand';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isAuthModalOpen: boolean;
  authModalView: 'role-selection' | 'user-login' | 'admin-login' | 'register';
  setUser: (user: User | null) => void;
  setAuthModalOpen: (isOpen: boolean) => void;
  setAuthModalView: (view: 'role-selection' | 'user-login' | 'admin-login' | 'register') => void;
  checkAuth: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  isAuthModalOpen: false,
  authModalView: 'role-selection',

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  
  setAuthModalOpen: (isOpen) => set({ isAuthModalOpen: isOpen, ...(isOpen && { authModalView: 'role-selection' }) }),
  
  setAuthModalView: (view) => set({ authModalView: view }),

  checkAuth: async () => {
    try {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const user = await res.json();
        set({ user, isAuthenticated: true, isLoading: false });
      } else {
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    } catch (err) {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  logout: async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      set({ user: null, isAuthenticated: false });
    } catch (err) {
      console.error('Logout failed', err);
    }
  }
}));
