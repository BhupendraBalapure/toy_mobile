import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { User } from '../types';

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  setAuth: (user: User, token: string) => Promise<void>;
  logout: () => Promise<void>;
  loadToken: () => Promise<string | null>;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isLoading: false,

      setAuth: async (user, token) => {
        await SecureStore.setItemAsync('auth-token', token);
        set({ user, token });
      },

      logout: async () => {
        await SecureStore.deleteItemAsync('auth-token');
        set({ user: null, token: null });
      },

      loadToken: async () => {
        const token = await SecureStore.getItemAsync('auth-token');
        if (token) {
          set({ token });
        }
        return token;
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ user: state.user }),
    }
  )
);
