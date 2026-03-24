import { api } from './api';
import { Category } from '../types';

export const categoryService = {
  getAll: () => api.get<Category[]>('/api/categories'),
  getById: (id: string) => api.get<Category>(`/api/categories/${id}`),
};
