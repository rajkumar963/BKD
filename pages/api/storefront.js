import { getStorefront } from '../../server/db.mjs';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).setHeader('Allow', 'GET').json({ error: 'Method not allowed.' });
  try {
    res.json(await getStorefront());
  } catch (error) {
    console.error('Catalog request failed:', error.name, error.code || '');
    res.status(503).json({ error: 'The catalog is temporarily unavailable.' });
  }
}
