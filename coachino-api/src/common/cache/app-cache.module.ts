import { Global, Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { AppCacheService } from './app-cache.service';
import { CACHE_TTL } from './cache.constants';

@Global()
@Module({
  imports: [
    CacheModule.register({
      ttl: CACHE_TTL.FIVE_MINUTES,
      max: 500,
    }),
  ],
  providers: [AppCacheService],
  exports: [AppCacheService],
})
export class AppCacheModule {}
