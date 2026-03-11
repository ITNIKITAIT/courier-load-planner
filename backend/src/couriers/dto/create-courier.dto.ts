import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateCourierDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @Min(1)
  hourlyLimit: number;
}
