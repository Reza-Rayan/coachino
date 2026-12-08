import { Inject, Injectable, Logger } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import type { Cache } from 'cache-manager';

@Injectable()
export class AppCacheService {
  private readonly logger = new Logger(AppCacheService.name);
  private readonly trackedKeys = new Set<string>();

  constructor(@Inject(CACHE_MANAGER) private readonly cacheManager: Cache) {}

  async get<T>(key: string): Promise<T | undefined> {
    return this.cacheManager.get<T>(key);
  }

  async set<T>(key: string, value: T, ttlMs?: number): Promise<void> {
    this.trackedKeys.add(key);
    await this.cacheManager.set(key, value, ttlMs);
  }

  async del(key: string): Promise<void> {
    this.trackedKeys.delete(key);
    await this.cacheManager.del(key);
  }

  /**
   * Cache-Aside helper: returns cached value if present; otherwise executes
   * factory, caches the result, and returns it.
   */
  async getOrSet<T>(
    key: string,
    factory: () => Promise<T>,
    ttlMs?: number,
  ): Promise<T> {
    const cached = await this.get<T>(key);
    if (cached !== undefined && cached !== null) {
      return cached;
    }

    const freshValue = await factory();
    await this.set(key, freshValue, ttlMs);
    return freshValue;
  }

  /**
   * Invalidates all cached keys starting with the given prefix
   * (useful for paginated query caches).
   */
  async delByPrefix(prefix: string): Promise<void> {
    const matchingKeys = Array.from(this.trackedKeys).filter((key) =>
      key.startsWith(prefix),
    );

    if (matchingKeys.length === 0) return;

    await Promise.all(matchingKeys.map((key) => this.del(key)));
    this.logger.debug(
      `Invalidated ${matchingKeys.length} cache keys with prefix "${prefix}"`,
    );
  }
}
