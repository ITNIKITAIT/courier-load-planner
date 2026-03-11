import { IsString, ValidateIf } from 'class-validator';

export class AssignOrderDto {
  @ValidateIf((o: AssignOrderDto) => o.courierId !== null)
  @IsString()
  courierId: string | null;
}
