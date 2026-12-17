import {execFileSync} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {PostgresDataSource} from '../../src/datasources/postgres.datasource';

export async function withTestDatabase(test: (url: string) => Promise<void>) {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error('DATABASE_URL must be set');

  const name = `test_${randomUUID().replaceAll('-', '')}`;
  const url = new URL(databaseUrl);
  url.pathname = `/${name}`;

  const admin = new PostgresDataSource(databaseUrl);
  try {
    await admin.connect();
    await admin.execute(`CREATE DATABASE "${name}"`);
    try {
      await test(url.toString());
    } finally {
      await admin.execute(`DROP DATABASE "${name}"`);
    }
  } finally {
    await admin.disconnect();
  }
}

export function migrate(url: string, command: 'up' | 'down') {
  const cli = require.resolve('db-migrate/bin/db-migrate');
  execFileSync(process.execPath, [cli, command], {
    env: {...process.env, DATABASE_URL: url},
    encoding: 'utf8',
    timeout: 5000,
  });
}
