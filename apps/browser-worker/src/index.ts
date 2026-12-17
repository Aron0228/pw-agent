import {createWorkerServer} from './server';

const server = createWorkerServer();

server.listen(Number(process.env.PORT ?? 3200), process.env.HOST ?? '127.0.0.1', () => {
  console.log('Browser worker listening');
});

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => server.close());
}
