import {Entity, hasMany, model, property} from '@loopback/repository';
import {Message} from './message.model';

const runStatuses = ['pending', 'running', 'completed', 'failed', 'cancelled'] as const;
export type RunStatus = typeof runStatuses[number];

@model({settings: {postgresql: {schema: 'public', table: 'runs'}}})
export class Run extends Entity {
  @property({type: 'string', id: true, generated: true, postgresql: {dataType: 'uuid'}})
  declare id: string;

  @property({type: 'string', required: true, postgresql: {columnName: 'owner_id'}})
  declare ownerId: string;

  @property({type: 'string', default: 'pending', jsonSchema: {enum: [...runStatuses]}})
  declare status: RunStatus;

  @property({type: 'date', defaultFn: 'now', postgresql: {columnName: 'created_at'}})
  declare createdAt: Date;

  @hasMany(() => Message, {keyTo: 'runId'})
  declare messages?: Message[];
}
