import { MongoClient } from 'mongodb';
import { products, stores } from './catalog.mjs';
import { initializeCatalog } from './seed.mjs';

// Vercel has no local MongoDB, so without MONGODB_URI the shop shows the built-in catalog and cannot take orders.
export const hasDatabase = Boolean(process.env.MONGODB_URI) || !process.env.VERCEL;

// Kept on globalThis so the Express entry point, Next.js bundles and reloads share one connection.
const shared = globalThis.bkdDatabase ??= { ready: null, client: null };

export function getDb() {
  return shared.ready ??= connect().catch(error => { shared.ready = null; throw error; });
}

async function connect() {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bkd_storefront', { serverSelectionTimeoutMS: 5000 });
  try {
    await client.connect();
    const db = client.db();
    await initializeCatalog(db);
    shared.client = client;
    return db;
  } catch (error) {
    await client.close();
    throw error;
  }
}

export async function closeDb() {
  await shared.client?.close();
}

export async function getStorefront() {
  if (!hasDatabase) return { products, stores };
  const db = await getDb();
  const list = name => db.collection(name).find({}, { projection: { _id: 0 } }).sort({ id: 1 }).toArray();
  const [savedProducts, savedStores] = await Promise.all([list('products'), list('stores')]);
  return { products: savedProducts, stores: savedStores };
}
