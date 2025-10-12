import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { SnippetService } from './snippet.service';
import { CreateSnippetDto, UpdateSnippetDto } from './dto';
import { Snippet } from '@prisma/client';

@Controller('snippets')
export class SnippetsController {
  constructor(private readonly snippetService: SnippetService) {}

  @Get()
  async findAll(): Promise<Snippet[]> {
    return this.snippetService.findAll();
  }

  @Get('search')
  async searchByTags(@Query('tags') tags: string): Promise<Snippet[]> {
    const tagArray = tags.split(',').map((tag) => tag.trim());
    return this.snippetService.searchByTags(tagArray);
  }

  @Get('user/:userId')
  async getUsersSnippets(@Param('userId') userId: string): Promise<Snippet[]> {
    return this.snippetService.findByUser(userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Snippet> {
    return this.snippetService.findOne(id);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createSnippetDto: CreateSnippetDto): Promise<Snippet> {
    return this.snippetService.createSnippet(createSnippetDto);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateSnippetDto: UpdateSnippetDto,
  ): Promise<Snippet> {
    return this.snippetService.update(id, updateSnippetDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async delete(@Param('id') id: string): Promise<Snippet> {
    return this.snippetService.delete(id);
  }
}
