import { serve } from '@hono/node-server';
import { createApp } from '#app';
import { createAuth, migrate } from '#auth';
import { loadSettings } from '#config';
import { createPool } from '#db';

const settings = loadSettings(process.env);
const pool = createPool(settings);
const auth = createAuth(settings, pool);
await migrate(auth);

const server = serve({ fetch: createApp(auth).fetch, port: settings.port }, ({ port }) => {
  console.log(`auth listening on :${port} (${settings.environment})`);
});

const shutdown = () => server.close(() => void pool.end());
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
