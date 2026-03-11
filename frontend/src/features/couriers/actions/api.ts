import { apiClient } from '@/api/client';
import type { Courier, CreateCourierDto } from '../model/types';

export const getCouriers = (): Promise<Courier[]> =>
  apiClient.get<Courier[]>('/couriers').then((r) => r.data);

export const createCourier = (dto: CreateCourierDto): Promise<Courier> =>
  apiClient.post<Courier>('/couriers', dto).then((r) => r.data);
