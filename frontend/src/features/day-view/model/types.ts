import type { Order } from '@/features/orders/model/types';

export interface SlotLoad {
  load: number;
  overload: number;
  orders: Order[];
}

export interface CourierDayView {
  id: string;
  name: string;
  hourlyLimit: number;
  loadBySlot: Partial<Record<number, SlotLoad>>;
}

export interface DayViewData {
  date: string;
  slots: number[];
  couriers: CourierDayView[];
  unassignedOrders: Order[];
}

export interface SelectedCell {
  courier: CourierDayView;
  hour: number;
  slotLoad: SlotLoad;
}
