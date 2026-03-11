import { Injectable } from '@nestjs/common';
import { Courier } from 'src/couriers/courier.entity';
import { Order } from 'src/orders/order.entity';

@Injectable()
export class InMemoryStorageService {
  couriers: Courier[] = [];
  orders: Order[] = [];
}
