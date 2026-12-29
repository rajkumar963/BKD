import { earlierAddresses, products, stores } from './catalog.mjs';

// Adds missing records and missing fields. A value edited in MongoDB is never overwritten.
export async function initializeCatalog(db) {
  for (const [collection, entries] of [['products', products], ['stores', stores]]) {
    await db.collection(collection).bulkWrite(entries.map(entry => ({
      updateOne: {
        filter: { _id: entry.id },
        update: [{ $replaceWith: { $mergeObjects: [{ $literal: entry }, '$$ROOT'] } }],
        upsert: true
      }
    })));
  }
  await db.collection('stores').bulkWrite(earlierAddresses.map((address, id) => ({
    updateOne: { filter: { _id: id, address }, update: { $set: { address: stores[id].address } } }
  })));
  await db.collection('orders').createIndexes([
    { key: { token: 1 }, unique: true },
    { key: { requestId: 1 }, unique: true }
  ]);
}
