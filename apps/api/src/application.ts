import {ApplicationConfig, BindingScope} from '@loopback/core';
import {RepositoryMixin} from '@loopback/repository';
import {RestApplication} from '@loopback/rest';
import {HealthController} from './controllers/health.controller';
import {PostgresDataSource} from './datasources/postgres.datasource';
import {MessageRepository} from './repositories/message.repository';
import {RunRepository} from './repositories/run.repository';
import {ReadinessService} from './services/readiness.service';
import {RedisService} from './services/redis.service';

export interface DependencyUrls {
  database: string;
  redis: string;
}

export class ApiApplication extends RepositoryMixin(RestApplication) {
  constructor(urls: DependencyUrls, options: ApplicationConfig = {}) {
    super(options);
    this.bind('config.postgres.url').to(urls.database);
    this.bind('config.redis.url').to(urls.redis);
    this.dataSource(PostgresDataSource);
    this.repository(RunRepository);
    this.repository(MessageRepository);
    this.bind('services.RedisService').toClass(RedisService).inScope(BindingScope.SINGLETON);
    this.bind('services.ReadinessService').toClass(ReadinessService);
    this.controller(HealthController);
  }
}
