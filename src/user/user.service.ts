import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { User } from '@prisma/client';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany();
  }

  async findOne(id: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async create(userData: Partial<User>): Promise<User> {
    return this.prisma.user.create({
      data: userData as any,
    });
  }

  async update(id: string, userData: Partial<User>): Promise<User | null> {
    return this.prisma.user.update({
      where: { id },
      data: userData,
    });
  }

  async remove(id: string): Promise<User> {
    return this.prisma.user.delete({ where: { id } });
  }
}
