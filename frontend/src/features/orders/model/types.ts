import { z } from 'zod';
import { addOrderSchema } from './schema';

export interface Order {
  id: string;
  date: string;
  scheduledHour: number;
  workUnits: number;
  courierId: string | null;
}

export interface CreateOrderDto {
  date: string;
  scheduledHour: number;
  workUnits: number;
  courierId: string | null;
}

export interface AssignOrderDto {
  courierId: string | null;
}

export type AddOrderFormValues = z.infer<typeof addOrderSchema>;
