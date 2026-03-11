import { Injectable } from '@nestjs/common';
import { InMemoryStorageService } from '../common/storage/in-memory-storage.service';
import { Courier } from '../couriers/courier.entity';
import { Order } from '../orders/order.entity';

const SLOTS = [10, 11, 12, 13, 14, 15, 16, 17] as const;

export interface SlotLoad {
  load: number;
  overload: number;
  orders: Order[];
}

export interface CourierDayView extends Courier {
  loadBySlot: Record<number, SlotLoad>;
}

export interface DayViewResponse {
  date: string;
  slots: readonly number[];
  couriers: CourierDayView[];
  unassignedOrders: Order[];
}

@Injectable()
export class DayViewService {
  constructor(private readonly storage: InMemoryStorageService) {}

  getDayView(date: string): DayViewResponse {
    const dateOrders = this.storage.orders.filter((o) => o.date === date);

    const couriers = this.storage.couriers.map((courier) => {
      const loadBySlot: Record<number, SlotLoad> = {};

      for (const hour of SLOTS) {
        const hourOrders = dateOrders.filter(
          (o) => o.courierId === courier.id && o.scheduledHour === hour,
        );
        const load = hourOrders.reduce((sum, o) => sum + o.workUnits, 0);
        loadBySlot[hour] = {
          load,
          overload: Math.max(0, load - courier.hourlyLimit),
          orders: hourOrders,
        };
      }

      return { ...courier, loadBySlot };
    });

    return {
      date,
      slots: SLOTS,
      couriers,
      unassignedOrders: dateOrders.filter((o) => o.courierId === null),
    };
  }
}
