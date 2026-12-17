import {createServer} from 'node:http';

export function createWorkerServer() {
  return createServer((request, response) => {
    if (request.method === 'GET' && request.url === '/health') {
      response.writeHead(200, {'Content-Type': 'application/json'});
      response.end(JSON.stringify({status: 'ready'}));
      return;
    }
    response.writeHead(404);
    response.end();
  });
}
