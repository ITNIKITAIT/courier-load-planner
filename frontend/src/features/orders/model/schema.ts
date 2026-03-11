import { z } from 'zod';

export const HOURS = [10, 11, 12, 13, 14, 15, 16, 17] as const;
export const UNASSIGNED_VALUE = 'Unassigned';

export const addOrderSchema = z.object({
  date: z.string().min(1, 'Date is required'),
  scheduledHour: z.string().min(1, 'Please select an hour'),
  workUnits: z
    .string()
    .min(1, 'Work units are required')
    .refine((v) => Number.isInteger(Number(v)) && Number(v) >= 1, {
      message: 'Must be a whole number ≥ 1',
    }),
  courierId: z.string(),
});

export const emptyOrderValues = (date: string) => ({
  date,
  scheduledHour: '',
  workUnits: '',
  courierId: UNASSIGNED_VALUE,
});
