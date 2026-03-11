import { Body, Controller, Param, Patch, Post } from '@nestjs/common';
import { AssignOrderDto } from './dto/assign-order.dto';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  create(@Body() dto: CreateOrderDto) {
    return this.ordersService.create(dto);
  }

  @Patch(':id/assign')
  assign(@Param('id') id: string, @Body() dto: AssignOrderDto) {
    return this.ordersService.assign(id, dto);
  }
}
