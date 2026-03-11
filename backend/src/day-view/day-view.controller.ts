import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { DayViewService } from './day-view.service';

@Controller('day-view')
export class DayViewController {
  constructor(private readonly dayViewService: DayViewService) {}

  @Get()
  getDayView(@Query('date') date: string) {
    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      throw new BadRequestException(
        'Query param "date" must be in YYYY-MM-DD format',
      );
    }
    return this.dayViewService.getDayView(date);
  }
}
