import { IsString, IsArray, IsOptional, IsNotEmpty } from 'class-validator';

// DTO for creating a new snippet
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

// DTO for updating a snippet (all fields optional)
export class UpdateSnippetDto {
  @IsOptional()
  @IsString()
  title?: string;

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  reviewerIds?: string[];
}
