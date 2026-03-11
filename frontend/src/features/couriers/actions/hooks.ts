import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import toast from 'react-hot-toast';

import { queryKeys } from '@/lib/queryKeys';
import type { CreateCourierDto } from '../model/types';
import { createCourier, getCouriers } from './api';

export const useGetCouriers = () =>
  useQuery({ queryKey: queryKeys.couriers, queryFn: getCouriers });

export const useCreateCourier = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateCourierDto) => createCourier(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.couriers });
      queryClient.invalidateQueries({ queryKey: ['day-view'] });
      toast.success('Courier added');
      onSuccess?.();
    },
    onError: (error: AxiosError<{ message: string }>) => {
      const message = error.response?.data?.message ?? 'Failed to add courier';
      toast.error(Array.isArray(message) ? message[0] : message);
    },
  });
};
