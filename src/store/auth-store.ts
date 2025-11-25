import { create } from 'zustand';
import Cookies from 'js-cookie';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: !!Cookies.get('auth_token'),
  login: (token: string, user: User) => {
    Cookies.set('auth_token', token, { expires: 7 }); // Expires in 7 days
    set({ user, isAuthenticated: true });
  },
  logout: () => {
    Cookies.remove('auth_token');
    set({ user: null, isAuthenticated: false });
  },
  setUser: (user: User) => set({ user }),
}));
