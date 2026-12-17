import {execFileSync} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {expect, it} from 'vitest';
import {PostgresDataSource} from '../../src/datasources/postgres.datasource';

it('runs db-migrate against a clean PostgreSQL database and can reapply', async () => {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL must be set');

  const testDatabase = `migration_${randomUUID().replaceAll('-', '')}`;
  const testUrl = new URL(process.env.DATABASE_URL);
  testUrl.pathname = `/${testDatabase}`;

  const admin = new PostgresDataSource(process.env.DATABASE_URL);
  try {
    await admin.connect();
    await admin.execute(`CREATE DATABASE "${testDatabase}"`);
    try {
      const cli = require.resolve('db-migrate/bin/db-migrate');
      const run = (command: string) => execFileSync(process.execPath, [cli, command], {
        env: {...process.env, DATABASE_URL: testUrl.toString()},
        encoding: 'utf8',
        timeout: 5000,
      });

      run('up');
      run('down');
      run('up');

      const database = new PostgresDataSource(testUrl.toString());
      try {
        await database.connect();
        expect(await database.execute("SELECT to_regclass('public.migrations') AS name"))
          .toEqual([{name: 'migrations'}]);
      } finally {
        await database.disconnect();
      }
    } finally {
      await admin.execute(`DROP DATABASE "${testDatabase}"`);
    }
  } finally {
    await admin.disconnect();
  }
}, 30_000);
