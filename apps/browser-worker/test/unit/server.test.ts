import {expect, it} from 'vitest';
import {createWorkerServer} from '../../src/server';

it('creates an unbound server so the entry point owns the listening address', () => {
  const server = createWorkerServer();
  expect(server.listening).toBe(false);
  expect(server.address()).toBeNull();
});
