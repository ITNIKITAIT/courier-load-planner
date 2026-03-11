import { Module } from '@nestjs/common';
import { StorageModule } from './common/storage/storage.module';
import { CouriersModule } from './couriers/couriers.module';
import { DayViewModule } from './day-view/day-view.module';
import { OrdersModule } from './orders/orders.module';
import { SeedService } from './seed/seed.service';

@Module({
  imports: [StorageModule, CouriersModule, OrdersModule, DayViewModule],
  providers: [SeedService],
})
export class AppModule {}
