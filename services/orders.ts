import { api } from './api';
import { Order } from '../types';

export const orderService = {
  create: (data: {
    items: { productId: string; quantity: number; price: number }[];
    totalAmount: number;
    paymentMode: string;
    shippingAddress: object;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
  }) => api.post<Order>('/api/orders', data),

  getAll: () => api.get<Order[]>('/api/orders'),
  getMyOrders: () => api.get<Order[]>('/api/orders/my'),
  getById: (id: string) => api.get<Order>(`/api/orders/${id}`),
};
