import {inject} from '@loopback/core';
import {PostgresDataSource} from '../datasources/postgres.datasource';
import {RedisService} from './redis.service';

export type Readiness = {status: 'ready' | 'unavailable'};

export class ReadinessService {
  constructor(
    @inject('datasources.postgres') private readonly postgres: PostgresDataSource,
    @inject('services.RedisService') private readonly redis: RedisService,
  ) {}

  async check(): Promise<Readiness> {
    await Promise.all([this.checkPostgres(), this.redis.ping()]);
    return {status: 'ready'};
  }

  private async checkPostgres() {
    if (!this.postgres.connected) await this.postgres.connect();
    await this.postgres.execute('SELECT 1');
  }
}
