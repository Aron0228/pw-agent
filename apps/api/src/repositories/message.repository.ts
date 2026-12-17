import {Getter, inject} from '@loopback/core';
import {BelongsToAccessor, DefaultTransactionalRepository, repository} from '@loopback/repository';
import {POSTGRES_DATASOURCE_BINDING_KEY, PostgresDataSource} from '../datasources/postgres.datasource';
import {Message} from '../models/message.model';
import {Run} from '../models/run.model';
import {RunRepository} from './run.repository';

export class MessageRepository extends DefaultTransactionalRepository<Message, string> {
  readonly run: BelongsToAccessor<Run, string>;

  constructor(
    @inject(POSTGRES_DATASOURCE_BINDING_KEY) dataSource: PostgresDataSource,
    @repository.getter('RunRepository') getRunRepository: Getter<RunRepository>,
  ) {
    super(Message, dataSource);
    this.run = this.createBelongsToAccessorFor('run', getRunRepository);
  }
}
