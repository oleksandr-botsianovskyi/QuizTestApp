import {
  IsBoolean,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateOptionDto {
  @IsString()
  @MinLength(1)
  @MaxLength(256)
  text: string;

  @IsBoolean()
  isCorrect: boolean;
}