import {Getter, inject} from '@loopback/core';
import {DefaultTransactionalRepository, HasManyRepositoryFactory, repository} from '@loopback/repository';
import {POSTGRES_DATASOURCE_BINDING_KEY, PostgresDataSource} from '../datasources/postgres.datasource';
import {Message} from '../models/message.model';
import {Run} from '../models/run.model';
import {MessageRepository} from './message.repository';

export class RunRepository extends DefaultTransactionalRepository<Run, string> {
  readonly messages: HasManyRepositoryFactory<Message, string>;

  constructor(
    @inject(POSTGRES_DATASOURCE_BINDING_KEY) dataSource: PostgresDataSource,
    @repository.getter('MessageRepository') getMessageRepository: Getter<MessageRepository>,
  ) {
    super(Run, dataSource);
    this.messages = this.createHasManyRepositoryFactoryFor('messages', getMessageRepository);
  }
}
