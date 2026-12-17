import {defineConfig, devices} from '@playwright/test';

export default defineConfig({
  testDir: './tests/acceptance',
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['github'], ['html', {open: 'never'}]] : 'list',
  use: {
    baseURL: 'http://127.0.0.1:4173',
    channel: process.env.PLAYWRIGHT_CHANNEL,
    trace: 'retain-on-failure',
  },
  projects: [{name: 'chromium', use: {...devices['Desktop Chrome']}}],
  webServer: [
    {
      command: 'pnpm --filter @pw-agent/api start',
      url: 'http://127.0.0.1:3100/api/health',
      env: {HOST: '127.0.0.1', PORT: '3100'},
    },
    {
      command: 'pnpm --filter @pw-agent/client preview --port 4173 --strictPort',
      url: 'http://127.0.0.1:4173',
      env: {API_PROXY_TARGET: 'http://127.0.0.1:3100'},
    },
  ],
});
