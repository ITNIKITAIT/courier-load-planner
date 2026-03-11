import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { InMemoryStorageService } from '../common/storage/in-memory-storage.service';
import { AssignOrderDto } from './dto/assign-order.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './order.entity';

@Injectable()
export class OrdersService {
  constructor(private readonly storage: InMemoryStorageService) {}

  create(dto: CreateOrderDto): Order {
    if (dto.courierId !== null && dto.courierId !== undefined) {
      const courierExists = this.storage.couriers.some(
        (c) => c.id === dto.courierId,
      );
      if (!courierExists) {
        throw new BadRequestException(
          `Courier with id "${dto.courierId}" not found`,
        );
      }
    }

    const order: Order = {
      id: uuidv4(),
      date: dto.date,
      scheduledHour: dto.scheduledHour,
      workUnits: dto.workUnits,
      courierId: dto.courierId ?? null,
    };

    this.storage.orders.push(order);
    return order;
  }

  assign(id: string, dto: AssignOrderDto): Order {
    const order = this.storage.orders.find((o) => o.id === id);
    if (!order) {
      throw new NotFoundException(`Order with id "${id}" not found`);
    }

    if (dto.courierId !== null && dto.courierId !== undefined) {
      const courierExists = this.storage.couriers.some(
        (c) => c.id === dto.courierId,
      );
      if (!courierExists) {
        throw new BadRequestException(
          `Courier with id "${dto.courierId}" not found`,
        );
      }
    }

    order.courierId = dto.courierId ?? null;
    return order;
  }
}
