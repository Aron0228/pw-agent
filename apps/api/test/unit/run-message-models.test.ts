import {expect, it} from 'vitest';
import {Message} from '../../src/models/message.model';
import {Run} from '../../src/models/run.model';

it('declares the run states, default state and run-to-messages relation', () => {
  expect(Run.definition.properties.status).toMatchObject({
    default: 'pending',
    jsonSchema: {enum: ['pending', 'running', 'completed', 'failed', 'cancelled']},
  });
  expect(Run.definition.relations.messages).toMatchObject({keyTo: 'runId'});
  expect(Run.definition.relations.messages.target()).toBe(Message);
});

it('declares chat roles and requires a run, role and content for each message', () => {
  const {runId, role, content} = Message.definition.properties;
  expect(runId.required).toBe(true);
  expect(content.required).toBe(true);
  expect(role).toMatchObject({required: true, jsonSchema: {enum: ['user', 'assistant']}});
  expect(Message.definition.relations.run.target()).toBe(Run);
});
