import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateSnippetDto, UpdateSnippetDto } from './dto';
import { Snippet } from '@prisma/client';

@Injectable()
export class SnippetService {
  constructor(private prisma: PrismaService) {}

  async createSnippet(data: CreateSnippetDto): Promise<Snippet> {
    const { reviewerIds, ...snippetData } = data;

    return await this.prisma.snippet.create({
      data: {
        ...snippetData,
        ...(reviewerIds && {
          reviewers: {
            connect: reviewerIds.map((id) => ({ id })),
          },
        }),
      },
      include: {
        author: true,
        reviewers: true,
      },
    });
  }

  async findAll(): Promise<Snippet[]> {
    return await this.prisma.snippet.findMany({
      include: {
        author: true,
        reviewers: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string): Promise<Snippet> {
    const snippet = await this.prisma.snippet.findUnique({
      where: { id },
      include: {
        author: true,
        reviewers: true,
      },
    });

    if (!snippet) {
      throw new NotFoundException(`Snippet with ID ${id} not found`);
    }

    return snippet;
  }

  async findByUser(userId: string): Promise<Snippet[]> {
    return await this.prisma.snippet.findMany({
      where: { authorId: userId },
      include: {
        author: true,
        reviewers: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async update(id: string, data: UpdateSnippetDto): Promise<Snippet> {
    const { reviewerIds, ...snippetData } = data;

    await this.findOne(id);

    return await this.prisma.snippet.update({
      where: { id },
      data: {
        ...snippetData,
        ...(reviewerIds && {
          reviewers: {
            set: reviewerIds.map((reviewerId) => ({ id: reviewerId })),
          },
        }),
      },
      include: {
        author: true,
        reviewers: true,
      },
    });
  }

  async delete(id: string): Promise<Snippet> {
    await this.findOne(id);

    return await this.prisma.snippet.delete({
      where: { id },
    });
  }

  async searchByTags(tags: string[]): Promise<Snippet[]> {
    return await this.prisma.snippet.findMany({
      where: {
        tags: {
          hasSome: tags,
        },
      },
      include: {
        author: true,
        reviewers: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}
