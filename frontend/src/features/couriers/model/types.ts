import { z } from 'zod';
import { addCourierSchema } from './schema';

export interface Courier {
  id: string;
  name: string;
  hourlyLimit: number;
}

export interface CreateCourierDto {
  name: string;
  hourlyLimit: number;
}

export type AddCourierFormValues = z.infer<typeof addCourierSchema>;
