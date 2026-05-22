import { Module, Controller, Get } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { ScheduleModule } from '@nestjs/schedule';
import { APP_GUARD } from '@nestjs/core';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PagesModule } from './pages/pages.module';
import { ProductsModule } from './products/products.module';
import { PostsModule } from './posts/posts.module';
import { MediaModule } from './media/media.module';
import { FormsModule } from './forms/forms.module';
import { CacheModule } from './cache/cache.module';
import { AuditModule } from './audit/audit.module';
import { RedirectsModule } from './redirects/redirects.module';
import { SeedService } from './seed/seed.service';

import { User } from './users/user.entity';
import { Page } from './pages/page.entity';
import { PageVersion } from './pages/page-version.entity';
import { Product } from './products/product.entity';
import { Post } from './posts/post.entity';
import { Media } from './media/media.entity';
import { FormSubmission } from './forms/form-submission.entity';
import { AuditLog } from './audit/audit-log.entity';
import { Redirect } from './redirects/redirect.entity';

@Controller('health')
class HealthController {
  @Get()
  check(): { status: string; timestamp: string } {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }
}

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ScheduleModule.forRoot(),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 120 }]),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST ?? 'localhost',
      port: Number(process.env.DATABASE_PORT ?? 5432),
      username: process.env.DATABASE_USER ?? 'krontech',
      password: process.env.DATABASE_PASSWORD ?? 'krontech',
      database: process.env.DATABASE_NAME ?? 'krontech',
      entities: [
        User,
        Page,
        PageVersion,
        Product,
        Post,
        Media,
        FormSubmission,
        AuditLog,
        Redirect,
      ],
      synchronize: process.env.DATABASE_SYNCHRONIZE !== 'false',
      retryAttempts: 20,
      retryDelay: 3000,
    }),
    CacheModule,
    AuditModule,
    AuthModule,
    UsersModule,
    PagesModule,
    ProductsModule,
    PostsModule,
    MediaModule,
    FormsModule,
    RedirectsModule,
  ],
  controllers: [HealthController],
  providers: [
    SeedService,
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule {}