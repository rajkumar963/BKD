import express from 'express';
import next from 'next';
import { closeDb, getDb } from './db.mjs';

const dev = !process.argv.includes('--production');
process.env.NODE_ENV ??= dev ? 'development' : 'production';
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '127.0.0.1';
const site = next({ dev, hostname: host, port, webpack: true });
let listener;

async function start() {
  await getDb();
  await site.prepare();
  const app = express();
  app.disable('x-powered-by');
  const render = site.getRequestHandler();
  app.use((req, res) => render(req, res));
  listener = app.listen(port, host, error => {
    // Express also calls this when the port cannot be opened.
    if (!error) console.log(`BKD storefront at http://${host}:${port}`);
  });
  listener.on('error', async error => {
    console.error(error.code === 'EADDRINUSE'
      ? `Port ${port} is already in use. Stop the other server, or set a different PORT in .env.`
      : 'Unable to listen: ' + error.code);
    await shutdown(1);
  });
}
async function shutdown(code) {
  if (listener?.listening) await new Promise(resolve => listener.close(resolve));
  await site.close();
  await closeDb();
  process.exit(code);
}
process.once('SIGTERM', () => shutdown(0));
process.once('SIGINT', () => shutdown(0));
start().catch(async error => {
  console.error('Startup failed:', error.name, error.code || 'Check MongoDB and server configuration.');
  await closeDb();
  process.exit(1);
});

