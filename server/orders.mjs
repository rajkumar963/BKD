import { randomBytes, randomInt } from 'node:crypto';
import { deliveryQuote } from '../lib/delivery.mjs';

const clean = (value, max) => typeof value === 'string' ? value.trim().replace(/\s+/g, ' ').slice(0, max) : '';
const ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
const reference = () => 'BKD-' + Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');

export function validateOrder(body) {
  const input = body && typeof body === 'object' ? body : {};
  const errors = {};
  const order = {
    requestId: typeof input.requestId === 'string' && /^[a-f0-9]{32}$/.test(input.requestId) ? input.requestId : '',
    name: clean(input.name, 80),
    phone: clean(input.phone, 20).replace(/^\+91|[\s-]/g, ''),
    fulfilment: input.fulfilment,
    address: clean(input.address, 240),
    pincode: clean(input.pincode, 6),
    note: clean(input.note, 300),
    storeId: input.storeId,
    items: []
  };
  if (!order.requestId) errors.form = 'Refresh the page and try again.';
  if (order.name.length < 2) errors.name = 'Enter your name.';
  if (!/^[6-9]\d{9}$/.test(order.phone)) errors.phone = 'Enter a 10-digit mobile number.';
  if (!['delivery', 'pickup'].includes(order.fulfilment)) errors.form = 'Choose delivery or pickup.';
  if (order.fulfilment === 'delivery') {
    if (order.address.length < 8) errors.address = 'Enter your house number, street and locality.';
    if (!/^[1-9]\d{5}$/.test(order.pincode)) errors.pincode = 'Enter a 6-digit PIN code.';
  } else { order.address = ''; order.pincode = ''; }
  if (!Number.isInteger(order.storeId)) errors.form = 'Choose a store.';
  const quantities = new Map();
  if (Array.isArray(input.items) && input.items.length <= 200) for (const item of input.items) {
    if (Number.isInteger(item?.id) && Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 99) quantities.set(item.id, item.quantity);
    else errors.form = 'Your basket contains an invalid item.';
  }
  if (!quantities.size) errors.form ??= 'Your basket is empty.';
  order.items = [...quantities].map(([id, quantity]) => ({ id, quantity }));
  return { order, errors };
}

const receipt = ({ token, reference, createdAt, name, fulfilment, store, items, total, savings, distanceKm = null, deliveryFee = null, payable = total }) =>
  ({ token, reference, createdAt, name, fulfilment, store, items, total, savings, distanceKm, deliveryFee, payable });

// Prices and delivery charges always come from the server, never from the browser.
export async function createOrder(db, body) {
  const { order, errors } = validateOrder(body);
  if (Object.keys(errors).length) return { status: 400, body: { errors } };
  const orders = db.collection('orders');
  const existing = await orders.findOne({ requestId: order.requestId });
  if (existing) return { status: 200, body: receipt(existing) };

  const [store, found] = await Promise.all([
    db.collection('stores').findOne({ id: order.storeId }, { projection: { _id: 0 } }),
    db.collection('products').find({ id: { $in: order.items.map(i => i.id) } }).toArray()
  ]);
  if (!store) return { status: 400, body: { errors: { form: 'Choose a store.' } } };
  const byId = new Map(found.map(p => [p.id, p]));
  if (byId.size !== order.items.length) return { status: 409, body: { errors: { form: 'Some items are no longer available. Refresh your basket and try again.' } } };

  const items = order.items.map(({ id, quantity }) => {
    const { name, size, price, mrp, image } = byId.get(id);
    return { id, name, size, price, mrp, image, quantity };
  });
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  // A shared location is used only to work out the distance. It is not saved with the order.
  const quote = order.fulfilment === 'delivery' ? deliveryQuote(store, { pincode: order.pincode, lat: body.lat, lng: body.lng }, total) : { status: 'ok', km: null, fee: 0 };
  if (quote.status === 'unknown') return { status: 400, body: { errors: { pincode: 'We do not deliver to this PIN code yet. Choose store pickup, or check the PIN code.' } } };
  if (quote.status === 'far') return { status: 400, body: { errors: { form: store.name + ' is about ' + quote.km + ' km away, which is too far for delivery. Choose a nearer store or store pickup.' } } };
  const { storeId, ...details } = order;
  const record = {
    ...details, store, items, status: 'requested', createdAt: new Date().toISOString(),
    token: randomBytes(16).toString('hex'), reference: reference(),
    total, distanceKm: quote.km, deliveryFee: quote.fee, payable: total + quote.fee,
    savings: items.reduce((sum, i) => sum + Math.max(0, i.mrp - i.price) * i.quantity, 0)
  };
  try { await orders.insertOne(record); }
  catch (error) {
    if (error.code !== 11000) throw error;
    const duplicate = await orders.findOne({ requestId: order.requestId });
    if (!duplicate) throw error;
    return { status: 200, body: receipt(duplicate) };
  }
  return { status: 201, body: receipt(record) };
}

export async function findOrder(db, token) {
  if (!/^[a-f0-9]{32}$/.test(token)) return null;
  const order = await db.collection('orders').findOne({ token });
  return order && receipt(order);
}

// Small in-memory limit so one client cannot flood the store with requests.
export function limitOrders({ max = 15, windowMs = 10 * 60 * 1000 } = {}) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    // Vercel sets x-real-ip itself. Elsewhere the header could be forged, so use the socket address.
    const ip = (process.env.VERCEL && req.headers['x-real-ip']) || req.socket.remoteAddress;
    if (hits.size > 5000) for (const [key, value] of hits) if (value.until < now) hits.delete(key);
    const entry = hits.get(ip);
    if (!entry || entry.until < now) hits.set(ip, { count: 1, until: now + windowMs });
    else if (++entry.count > max) return res.status(429).json({ errors: { form: 'Too many order requests. Please wait a few minutes or call the store.' } });
    next();
  };
}
