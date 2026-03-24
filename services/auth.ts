import { api } from './api';
import { User } from '../types';

interface AuthResponse {
  user: User;
  token: string;
}

export const authService = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/api/auth/mobile-login', { email, password }),

  register: (data: { name: string; email: string; password: string; phone?: string }) =>
    api.post<AuthResponse>('/api/auth/mobile-register', data),
};
