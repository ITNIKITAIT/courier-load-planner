import { useQuery } from '@tanstack/react-query';

import { queryKeys } from '@/lib/queryKeys';
import { getDayView } from './api';

export const useGetDayView = (date: string) =>
  useQuery({
    queryKey: queryKeys.dayView(date),
    queryFn: () => getDayView(date),
    enabled: Boolean(date),
  });
