import {expect, it} from 'vitest';
import {HealthController} from '../../src/controllers/health.controller';
import {Readiness} from '../../src/services/readiness.service';

it('maps dependency failures to a generic 503', async () => {
  const readiness = {
    check(): Promise<Readiness> {
      return Promise.reject(new Error('private connection details'));
    },
  };
  await expect(new HealthController(readiness).health()).rejects.toMatchObject({
    statusCode: 503,
    message: 'A required service is unavailable',
  });
});
