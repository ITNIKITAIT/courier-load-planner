export const queryKeys = {
  couriers: ['couriers'] as const,
  dayView: (date: string) => ['day-view', date] as const,
};
