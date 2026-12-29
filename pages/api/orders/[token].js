import { getDb, hasDatabase } from '../../../server/db.mjs';
import { findOrder } from '../../../server/orders.mjs';

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).setHeader('Allow', 'GET').json({ error: 'Method not allowed.' });
  try {
    const order = hasDatabase ? await findOrder(await getDb(), req.query.token) : null;
    if (!order) return res.status(404).json({ error: 'Order not found.' });
    res.json(order);
  } catch (error) {
    console.error('Order lookup failed:', error.name, error.code || '');
    res.status(503).json({ error: 'The order service is unavailable.' });
  }
}
