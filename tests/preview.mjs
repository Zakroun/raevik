import { preview } from 'astro';

export default async function setup() {
  const server = await preview({ server: { host: '127.0.0.1', port: 52792 } });
  if (server.port !== 52792) {
    await server.stop();
    throw new Error('Test port 52792 is busy');
  }
  return () => server.stop();
}
