import {once} from 'node:events';
import type {AddressInfo} from 'node:net';
import {chromium} from 'playwright';
import {expect, it} from 'vitest';
import {createWorkerServer} from '../../src/server';

it('serves its readiness endpoint to the installed Chromium browser', async () => {
  const server = createWorkerServer().listen(0, '127.0.0.1');
  await once(server, 'listening');
  try {
    const browser = await chromium.launch({channel: process.env.PLAYWRIGHT_CHANNEL});
    try {
      const page = await browser.newPage();
      const {port} = server.address() as AddressInfo;
      const response = await page.goto(`http://127.0.0.1:${port}/health`);
      expect(response?.status()).toBe(200);
      expect(await response?.json()).toEqual({status: 'ready'});
    } finally {
      await browser.close();
    }
  } finally {
    await new Promise<void>((resolve, reject) => {
      server.close(error => error ? reject(error) : resolve());
    });
  }
}, 15_000);
