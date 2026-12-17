import {expect, it} from 'vitest';
import {ApiApplication} from '../../src/application';
import {readDependencyUrls} from '../../src/config';

it('checks PostgreSQL and Redis through the running LoopBack HTTP endpoint', async () => {
  const app = new ApiApplication(readDependencyUrls(process.env), {
    rest: {port: 0, host: '127.0.0.1'},
  });
  await app.start();
  try {
    const response = await fetch(`${app.restServer.url}/api/health`);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({status: 'ready'});

    const spec = await app.restServer.getApiSpec();
    expect(spec.paths['/api/health']?.get).toBeDefined();
  } finally {
    await app.stop();
  }
});
