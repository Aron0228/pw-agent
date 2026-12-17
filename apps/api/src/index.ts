import {ApiApplication} from './application';
import {readDependencyUrls} from './config';

async function main() {
  const app = new ApiApplication(readDependencyUrls(process.env), {
    rest: {
      host: process.env.HOST ?? '127.0.0.1',
      port: Number(process.env.PORT ?? 3100),
    },
  });
  await app.start();
  console.log(`API listening at ${app.restServer.url}`);

  for (const signal of ['SIGINT', 'SIGTERM'] as const) {
    process.once(signal, () => {
      void app.stop().catch(error => {
        console.error(error);
        process.exitCode = 1;
      });
    });
  }
}

void main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
