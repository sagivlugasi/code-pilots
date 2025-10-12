import { IsString, IsArray, IsOptional, IsNotEmpty } from 'class-validator';

export class CreateSnippetDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsNotEmpty()
  @IsString()
  content: string;

  @IsArray()
  @IsString({ each: true })
  tags: string[];

  @IsNotEmpty()
  @IsString()
  authorId: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  reviewerIds?: string[];
}
