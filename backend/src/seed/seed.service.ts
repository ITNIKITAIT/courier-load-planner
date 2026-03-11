import { Injectable, OnApplicationBootstrap } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { InMemoryStorageService } from '../common/storage/in-memory-storage.service';
import { Courier } from '../couriers/courier.entity';
import { Order } from '../orders/order.entity';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  constructor(private readonly storage: InMemoryStorageService) {}

  onApplicationBootstrap(): void {
    this.seed();
  }

  private seed(): void {
    const alice: Courier = { id: uuidv4(), name: 'Alice', hourlyLimit: 5 };
    const bob: Courier = { id: uuidv4(), name: 'Bob', hourlyLimit: 4 };
    const charlie: Courier = { id: uuidv4(), name: 'Charlie', hourlyLimit: 6 };
    this.storage.couriers.push(alice, bob, charlie);

    const today = new Date().toISOString().split('T')[0];
    const orders: Order[] = [
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 10,
        workUnits: 3,
        courierId: alice.id,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 10,
        workUnits: 4,
        courierId: alice.id,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 11,
        workUnits: 2,
        courierId: alice.id,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 14,
        workUnits: 5,
        courierId: alice.id,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 12,
        workUnits: 5,
        courierId: bob.id,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 13,
        workUnits: 3,
        courierId: bob.id,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 16,
        workUnits: 2,
        courierId: bob.id,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 11,
        workUnits: 4,
        courierId: charlie.id,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 13,
        workUnits: 6,
        courierId: charlie.id,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 15,
        workUnits: 3,
        courierId: charlie.id,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 10,
        workUnits: 2,
        courierId: null,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 15,
        workUnits: 1,
        courierId: null,
      },
      {
        id: uuidv4(),
        date: today,
        scheduledHour: 17,
        workUnits: 3,
        courierId: null,
      },
    ];

    this.storage.orders.push(...orders);
  }
}
