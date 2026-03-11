import { apiClient } from '@/api/client';
import type { Order, CreateOrderDto, AssignOrderDto } from '../model/types';

export const createOrder = (dto: CreateOrderDto): Promise<Order> =>
  apiClient.post<Order>('/orders', dto).then((r) => r.data);

export const assignOrder = (id: string, dto: AssignOrderDto): Promise<Order> =>
  apiClient.patch<Order>(`/orders/${id}/assign`, dto).then((r) => r.data);
