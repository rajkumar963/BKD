import express from 'express';
import next from 'next';
import { MongoClient } from 'mongodb';
import { fileURLToPath } from 'node:url';
import { initializeCatalog } from './seed.mjs';
import { createOrder, findOrder, limitOrders } from './orders.mjs';

const dev = !process.argv.includes('--production');
process.env.NODE_ENV ??= dev ? 'development' : 'production';
const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '127.0.0.1';
const dbClient = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bkd_storefront', {
  serverSelectionTimeoutMS: 5000
});
const site = next({ dev, hostname: host, port, webpack: true });
let listener;

async function start() {
  await dbClient.connect();
  const db = dbClient.db();
  await initializeCatalog(db);
  await site.prepare();
  const app = express();
  app.disable('x-powered-by');
  app.use('/assets', express.static(fileURLToPath(new URL('../assets/', import.meta.url))));
  const list = collection => db.collection(collection).find({}, { projection: { _id: 0 } }).sort({ id: 1 }).toArray();
  app.get('/api/storefront', async (_req, res) => {
    const [products, stores] = await Promise.all([list('products'), list('stores')]);
    res.json({ products, stores });
  });
  app.post('/api/orders', limitOrders(), express.json({ limit: '32kb' }), async (req, res) => {
    const result = await createOrder(db, req.body);
    res.set('Cache-Control', 'no-store').status(result.status).json(result.body);
  });
  app.get('/api/orders/:token', async (req, res) => {
    const order = await findOrder(db, req.params.token);
    res.set('Cache-Control', 'no-store');
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    res.json(order);
  });
  app.use('/api', (_req, res) => res.status(404).json({ error: 'API endpoint not found.' }));
  app.use((error, _req, res, nextHandler) => {
    if (res.headersSent) return nextHandler(error);
    if (error.status >= 400 && error.status < 500) return res.status(error.status).json({ errors: { form: 'The request could not be read.' } });
    console.error('Catalog request failed:', error.name);
    res.status(503).json({ error: 'The catalog is temporarily unavailable.' });
  });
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
  await dbClient.close();
  process.exit(code);
}
process.once('SIGTERM', () => shutdown(0));
process.once('SIGINT', () => shutdown(0));
start().catch(async error => {
  console.error('Startup failed:', error.name, error.code || 'Check MongoDB and server configuration.');
  await dbClient.close();
  process.exit(1);
});

