import {belongsTo, Entity, model, property} from '@loopback/repository';
import {Run} from './run.model';

const messageRoles = ['user', 'assistant'] as const;
export type MessageRole = typeof messageRoles[number];

@model({settings: {postgresql: {schema: 'public', table: 'messages'}}})
export class Message extends Entity {
  @property({type: 'string', id: true, generated: true, postgresql: {dataType: 'uuid'}})
  declare id: string;

  @belongsTo(() => Run, {name: 'run'}, {
    type: 'string',
    required: true,
    postgresql: {columnName: 'run_id', dataType: 'uuid'},
  })
  declare runId: string;

  @property({type: 'string', required: true, jsonSchema: {enum: [...messageRoles]}})
  declare role: MessageRole;

  @property({type: 'string', required: true})
  declare content: string;

  @property({type: 'date', defaultFn: 'now', postgresql: {columnName: 'created_at'}})
  declare createdAt: Date;
}
