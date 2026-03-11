import {
  IsDateString,
  IsInt,
  IsString,
  Max,
  Min,
  ValidateIf,
} from 'class-validator';

export class CreateOrderDto {
  @IsDateString()
  date: string;

  @IsInt()
  @Min(10)
  @Max(17)
  scheduledHour: number;

  @IsInt()
  @Min(1)
  workUnits: number;

  @ValidateIf((o: CreateOrderDto) => o.courierId !== null)
  @IsString()
  courierId: string | null = null;
}
