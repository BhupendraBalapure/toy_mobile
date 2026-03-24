import { api } from './api';
import { Brand } from '../types';

export const brandService = {
  getAll: () => api.get<Brand[]>('/api/brands'),
  getById: (id: string) => api.get<Brand>(`/api/brands/${id}`),
};
