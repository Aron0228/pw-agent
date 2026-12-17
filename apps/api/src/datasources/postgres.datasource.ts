import {inject, lifeCycleObserver} from '@loopback/core';
import {juggler} from '@loopback/repository';

@lifeCycleObserver('datasource')
export class PostgresDataSource extends juggler.DataSource {
  static dataSourceName = 'postgres';

  constructor(@inject('config.postgres.url') url: string) {
    super({
      name: 'postgres',
      connector: 'postgresql',
      url,
      lazyConnect: true,
      connectionTimeoutMillis: 2000,
    });
  }
}
