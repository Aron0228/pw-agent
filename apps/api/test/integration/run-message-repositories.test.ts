import {randomUUID} from 'node:crypto';
import {expect, it} from 'vitest';
import {ApiApplication} from '../../src/application';
import {readDependencyUrls} from '../../src/config';
import {MessageRepository} from '../../src/repositories/message.repository';
import {RunRepository} from '../../src/repositories/run.repository';
import {migrate, withTestDatabase} from '../support/test-database';

async function withRepositories(test: (runs: RunRepository, messages: MessageRepository) => Promise<void>) {
  await withTestDatabase(async url => {
    migrate(url, 'up');
    const app = new ApiApplication(readDependencyUrls({...process.env, DATABASE_URL: url}), {
      rest: {port: 0, host: '127.0.0.1'},
    });
    await app.start();
    try {
      const runs = await app.getRepository(RunRepository);
      const messages = await app.getRepository(MessageRepository);
      await test(runs, messages);
    } finally {
      await app.stop();
    }
  });
}

it('persists runs and messages through the application repositories and reads both relations', async () => {
  await withRepositories(async (runs, messages) => {
    const run = await runs.create({ownerId: 'demo-owner'});
    const otherRun = await runs.create({ownerId: 'other-demo-owner'});

    const question = await runs.messages(run.id).create({role: 'user', content: 'Szintetikus hiteligény'});
    const reply = await messages.create({runId: run.id, role: 'assistant', content: 'Mekkora összeget kérsz?'});
    await runs.messages(otherRun.id).create({role: 'user', content: 'Másik szintetikus hiteligény'});

    expect(await runs.findById(run.id)).toMatchObject({
      id: run.id, ownerId: 'demo-owner', status: 'pending', createdAt: expect.any(Date),
    });
    await runs.updateById(run.id, {status: 'running'});
    expect((await messages.run(reply.id)).status).toBe('running');
    expect(await messages.findById(question.id)).toMatchObject({
      runId: run.id, role: 'user', content: 'Szintetikus hiteligény', createdAt: expect.any(Date),
    });
    expect((await runs.messages(run.id).find()).map(message => message.id).sort())
      .toEqual([question.id, reply.id].sort());

    await expect(messages.create({runId: randomUUID(), role: 'user', content: 'Synthetic orphan'}))
      .rejects.toMatchObject({code: '23503'});
    await runs.deleteById(run.id);
    expect(await runs.messages(run.id).find()).toEqual([]);
    expect(await runs.messages(otherRun.id).find()).toHaveLength(1);
  });
}, 15_000);

it('rolls back writes to both repositories in a shared transaction', async () => {
  await withRepositories(async (runs, messages) => {
    const transaction = await runs.beginTransaction();
    try {
      const run = await runs.create({ownerId: 'demo-owner'}, {transaction});
      const message = await runs.messages(run.id).create({role: 'user', content: 'Synthetic message'}, {transaction});
      expect(await messages.findById(message.id, undefined, {transaction})).toMatchObject({runId: run.id});
    } finally {
      await transaction.rollback();
    }
    expect(await runs.count()).toEqual({count: 0});
    expect(await messages.count()).toEqual({count: 0});
  });
}, 15_000);
