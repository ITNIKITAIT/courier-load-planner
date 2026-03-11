import { z } from 'zod';

export const addCourierSchema = z.object({
  name: z.string().min(1, 'Name is required').trim(),
  hourlyLimit: z
    .string()
    .min(1, 'Hourly limit is required')
    .refine((v) => Number.isInteger(Number(v)) && Number(v) >= 1, {
      message: 'Must be a whole number ≥ 1',
    }),
});
