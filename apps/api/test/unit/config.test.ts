import {describe, expect, it} from 'vitest';
import {readDependencyUrls} from '../../src/config';

describe('readDependencyUrls', () => {
  it('reads the configured URLs', () => {
    expect(readDependencyUrls({DATABASE_URL: 'postgres://db/example', REDIS_URL: 'redis://cache'}))
      .toEqual({database: 'postgres://db/example', redis: 'redis://cache'});
  });

  it.each([{DATABASE_URL: 'postgres://db/example'}, {REDIS_URL: 'redis://cache'}])(
    'rejects incomplete infrastructure configuration',
    env => expect(() => readDependencyUrls(env)).toThrow('DATABASE_URL and REDIS_URL'),
  );
});
