import { JwtService } from './auth/jwt.service';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SnippetModule } from './snippet/snippet.module';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [SnippetModule, UserModule, PrismaModule, AuthModule],
  controllers: [AppController],
  providers: [JwtService, AppService],
})
export class AppModule {}
