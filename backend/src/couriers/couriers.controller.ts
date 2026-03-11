import { Body, Controller, Get, Post } from '@nestjs/common';
import { CouriersService } from './couriers.service';
import { CreateCourierDto } from './dto/create-courier.dto';

@Controller('couriers')
export class CouriersController {
  constructor(private readonly couriersService: CouriersService) {}

  @Get()
  findAll() {
    return this.couriersService.findAll();
  }

  @Post()
  create(@Body() dto: CreateCourierDto) {
    return this.couriersService.create(dto);
  }
}
