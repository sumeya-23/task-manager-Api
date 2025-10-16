import { IsNotEmpty, IsString, MinLength, MaxLength } from 'class-validator';
export class CreateTaskDto {
    
   @IsNotEmpty()
  @IsString()
  @MinLength(3)
  @MaxLength(50)
    title:string;

    @IsNotEmpty()
    @IsString()
    @MinLength(10)
    @MaxLength(100)
    description: string;
}
