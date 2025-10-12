import { PartialType } from '@nestjs/mapped-types';
import { CreateSnippetDto } from './create-snippet.dto';
import { IsOptional, IsArray, IsString } from 'class-validator';

// Using PartialType makes all fields optional automatically
export class UpdateSnippetDto extends PartialType(CreateSnippetDto) {
  // Override authorId to make it non-updatable
  authorId?: never;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  reviewerIds?: string[];
}
