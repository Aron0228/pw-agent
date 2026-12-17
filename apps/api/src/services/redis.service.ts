import {inject} from '@loopback/core';
import Redis from 'ioredis';

export class RedisService {
  constructor(@inject('config.redis.url') private readonly url: string) {}

  async ping() {
    const client = new Redis(this.url, {
      lazyConnect: true,
      connectTimeout: 2000,
      commandTimeout: 2000,
      retryStrategy: () => null,
    });
    try {
      await client.connect();
      return await client.ping();
    } finally {
      client.disconnect();
    }
  }
}
