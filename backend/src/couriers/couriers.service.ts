import { Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { InMemoryStorageService } from '../common/storage/in-memory-storage.service';
import { Courier } from './courier.entity';
import { CreateCourierDto } from './dto/create-courier.dto';

@Injectable()
export class CouriersService {
  constructor(private readonly storage: InMemoryStorageService) {}

  findAll(): Courier[] {
    return this.storage.couriers;
  }

  create(dto: CreateCourierDto): Courier {
    const courier: Courier = {
      id: uuidv4(),
      name: dto.name,
      hourlyLimit: dto.hourlyLimit,
    };
    this.storage.couriers.push(courier);
    return courier;
  }

  findById(id: string): Courier | undefined {
    return this.storage.couriers.find((c) => c.id === id);
  }
}
