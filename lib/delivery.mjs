// Delivery rules, shared by the browser (estimate) and the server (final amount on the order).
import { PINCODES } from './pincodes.mjs';

// upTo is road distance in km. Orders of freeAbove rupees or more are delivered free in that zone.
export const ZONES = [
  { upTo: 2, fee: 20, freeAbove: 299 },
  { upTo: 4, fee: 30, freeAbove: 499 },
  { upTo: 6, fee: 45, freeAbove: 799 },
  { upTo: 10, fee: 70, freeAbove: 1499 }
];
export const MAX_KM = ZONES.at(-1).upTo;
// City roads are longer than a straight line, so distances are scaled up to estimate the ride.
const ROAD_FACTOR = 1.3;

function straightKm(a, b) {
  const rad = d => d * Math.PI / 180;
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lng - a.lng) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
const isPoint = p => Number.isFinite(p?.lat) && Number.isFinite(p?.lng);

export const areaOf = pincode => Object.hasOwn(PINCODES, pincode) ? PINCODES[pincode][2] : null;

// A shared location counts only when it agrees with the PIN code the shopper typed.
export function locate(address) {
  if (!address || !Object.hasOwn(PINCODES, address.pincode)) return null;
  const [lat, lng] = PINCODES[address.pincode];
  const centre = { lat, lng };
  return isPoint(address) && straightKm(address, centre) <= 6 ? { lat: address.lat, lng: address.lng } : centre;
}

export function nearestPincode(point) {
  const best = Object.entries(PINCODES).map(([pincode, [lat, lng]]) => ({ pincode, km: straightKm(point, { lat, lng }) })).sort((a, b) => a.km - b.km)[0];
  return best && best.km <= 6 ? best.pincode : null;
}

export function distanceKm(store, address) {
  const point = locate(address);
  if (!point || !isPoint(store)) return null;
  return Math.max(0.5, Math.round(straightKm(store, point) * ROAD_FACTOR * 10) / 10);
}

export function nearestStore(stores, address) {
  return stores.map(store => ({ store, km: distanceKm(store, address) })).filter(s => s.km !== null).sort((a, b) => a.km - b.km)[0] || null;
}

// status: 'ok', 'far' (beyond the last zone) or 'unknown' (no address, or a PIN code we do not cover).
export function deliveryQuote(store, address, subtotal) {
  const km = distanceKm(store, address);
  if (km === null) return { status: 'unknown', km: null, fee: 0 };
  const zone = ZONES.find(z => km <= z.upTo);
  if (!zone) return { status: 'far', km, fee: 0 };
  const free = subtotal >= zone.freeAbove;
  return { status: 'ok', km, fee: free ? 0 : zone.fee, baseFee: zone.fee, freeAbove: zone.freeAbove, moreForFree: free ? 0 : zone.freeAbove - subtotal };
}
