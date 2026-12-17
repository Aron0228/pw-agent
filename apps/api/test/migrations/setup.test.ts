import {expect, it} from 'vitest';
import {PostgresDataSource} from '../../src/datasources/postgres.datasource';
import {migrate, withTestDatabase} from '../support/test-database';

it('installs, rolls back and reapplies the runs and messages schema', async () => {
  await withTestDatabase(async url => {
    const database = new PostgresDataSource(url);
    try {
      await database.connect();
      const schema = () => database.execute(`
        SELECT to_regclass('public.runs')::text AS runs,
               to_regclass('public.messages')::text AS messages
      `);
      expect(await schema()).toEqual([{runs: null, messages: null}]);

      migrate(url, 'up');
      expect(await schema()).toEqual([{runs: 'runs', messages: 'messages'}]);
      const [run] = await database.execute(
        'INSERT INTO runs (owner_id) VALUES ($1) RETURNING id, status, created_at',
        ['demo-owner'],
      );
      expect(run).toEqual({id: expect.any(String), status: 'pending', created_at: expect.any(Date)});
      await database.execute(
        'INSERT INTO messages (run_id, role, content) VALUES ($1, $2, $3)',
        [run.id, 'user', 'Synthetic loan request'],
      );
      expect(await database.execute(
        "SELECT indexname FROM pg_indexes WHERE schemaname = 'public' AND tablename IN ('runs', 'messages')",
      )).toEqual(expect.arrayContaining([
        {indexname: 'runs_owner_created_at_idx'},
        {indexname: 'messages_run_created_at_idx'},
      ]));

      migrate(url, 'down');
      expect(await schema()).toEqual([{runs: null, messages: null}]);

      migrate(url, 'up');
      expect(await schema()).toEqual([{runs: 'runs', messages: 'messages'}]);
      expect(await database.execute('SELECT id FROM runs')).toEqual([]);
      expect(await database.execute('SELECT id FROM messages')).toEqual([]);
    } finally {
      await database.disconnect();
    }
  });
}, 30_000);

it('enforces owner, status, role and run references in PostgreSQL', async () => {
  await withTestDatabase(async url => {
    migrate(url, 'up');
    const database = new PostgresDataSource(url);
    try {
      await database.connect();
      await expect(database.execute("INSERT INTO runs (owner_id) VALUES (' ')")).rejects
        .toMatchObject({code: '23514'});
      await expect(database.execute("INSERT INTO runs (owner_id, status) VALUES ('demo-owner', 'unknown')"))
        .rejects.toMatchObject({code: '23514'});

      const [run] = await database.execute("INSERT INTO runs (owner_id) VALUES ('demo-owner') RETURNING id");
      await expect(database.execute(
        "INSERT INTO messages (run_id, role, content) VALUES ($1, 'unknown', 'Synthetic message')", [run.id],
      )).rejects.toMatchObject({code: '23514'});
      await expect(database.execute(
        "INSERT INTO messages (run_id, role, content) VALUES (gen_random_uuid(), 'user', 'Synthetic message')",
      )).rejects.toMatchObject({code: '23503'});
    } finally {
      await database.disconnect();
    }
  });
}, 15_000);
