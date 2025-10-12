import { Module } from '@nestjs/common';
import { SnippetsController } from './snippet.controller';
import { SnippetService } from './snippet.service';
import { PrismaService } from '../prisma.service';

@Module({
  imports: [],
  controllers: [SnippetsController],
  providers: [SnippetService, PrismaService],
})
export class SnippetModule {}
