import { apiClient } from '@/api/client';
import type { DayViewData } from '../model/types';

export const getDayView = (date: string): Promise<DayViewData> =>
  apiClient
    .get<DayViewData>('/day-view', { params: { date } })
    .then((r) => r.data);
