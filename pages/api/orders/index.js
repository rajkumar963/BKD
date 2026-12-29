import { getDb, hasDatabase } from '../../../server/db.mjs';
import { createOrder, limitOrders } from '../../../server/orders.mjs';

export const config = { api: { bodyParser: { sizeLimit: '32kb' } } };
const limit = limitOrders();

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).setHeader('Allow', 'POST').json({ error: 'Method not allowed.' });
  let allowed = false;
  limit(req, res, () => { allowed = true; });
  if (!allowed) return;
  if (!hasDatabase) return res.status(503).json({ errors: { form: 'Online order requests are not available right now. Please call the store to order.' } });
  try {
    const result = await createOrder(await getDb(), req.body);
    res.status(result.status).json(result.body);
  } catch (error) {
    console.error('Order request failed:', error.name, error.code || '');
    res.status(503).json({ errors: { form: 'The order service is unavailable. Please try again or call the store.' } });
  }
}
