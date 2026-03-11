import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { AxiosError } from 'axios';
import toast from 'react-hot-toast';

import { queryKeys } from '@/lib/queryKeys';
import type { AssignOrderDto, CreateOrderDto } from '../model/types';
import { assignOrder, createOrder } from './api';

export const useCreateOrder = (onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateOrderDto) => createOrder(dto),
    onSuccess: (order) => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.dayView(order.date),
      });
      toast.success('Order added');
      onSuccess?.();
    },
    onError: (error: AxiosError<{ message: string | string[] }>) => {
      const message = error.response?.data?.message ?? 'Failed to add order';
      toast.error(Array.isArray(message) ? message[0] : message);
    },
  });
};

export const useAssignOrder = (date: string, onSuccess?: () => void) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, dto }: { id: string; dto: AssignOrderDto }) =>
      assignOrder(id, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.dayView(date) });
      toast.success('Order reassigned');
      onSuccess?.();
    },
    onError: (error: AxiosError<{ message: string | string[] }>) => {
      const message =
        error.response?.data?.message ?? 'Failed to reassign order';
      toast.error(Array.isArray(message) ? message[0] : message);
    },
  });
};
