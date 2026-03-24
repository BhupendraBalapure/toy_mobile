import { api } from './api';
import { Banner, BannerCTA } from '../types';

export const bannerService = {
  getAll: () => api.get<Banner[]>('/api/banners'),
  getCTAs: () => api.get<BannerCTA[]>('/api/banner-cta'),
};
