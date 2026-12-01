import { Type } from 'class-transformer';
import {
  IsArray,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  ValidateNested,
} from 'class-validator';

import { QuestionType } from '../../../generated/prisma/client.js';
import { CreateOptionDto } from './create-option.dto.js';

export class CreateQuestionDto {
  @IsString()
  @MinLength(5)
  @MaxLength(1024)
  text: string;

  @IsEnum(QuestionType)
  type: QuestionType;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOptionDto)
  options?: CreateOptionDto[];
}
