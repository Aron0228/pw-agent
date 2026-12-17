import {cleanup, render, screen, waitFor} from '@testing-library/react';
import {expect, it, vi} from 'vitest';
import {ApiApplication} from '../../../api/src/application';
import {readDependencyUrls} from '../../../api/src/config';
import {App} from '../../src/App';

it('connects the rendered workspace to the real API and announces readiness', async () => {
  const app = new ApiApplication(readDependencyUrls(process.env), {
    rest: {port: 0, host: '127.0.0.1'},
  });
  await app.start();
  const nativeFetch = globalThis.fetch;
  vi.stubGlobal('fetch', (path: string, init?: RequestInit) =>
    nativeFetch(new URL(path, app.restServer.url), init),
  );
  try {
    render(<App />);
    expect(screen.getByRole('region', {name: 'Böngésző'})).toBeDefined();
    expect(screen.getByRole('region', {name: 'Beszélgetés'})).toBeDefined();
    await waitFor(() => expect(screen.getByRole('status').textContent).toBe('Az API elérhető.'));
  } finally {
    cleanup();
    vi.unstubAllGlobals();
    await app.stop();
  }
});
