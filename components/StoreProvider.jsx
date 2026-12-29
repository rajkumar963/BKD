import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { deliveryQuote } from '../lib/delivery.mjs';

const Context = createContext(null);
export const useStore = () => useContext(Context);

export function readSaved(key) {
  try { return JSON.parse(localStorage.getItem('bkd-' + key)); } catch { return null; }
}
export function writeSaved(key, value) {
  try { localStorage.setItem('bkd-' + key, JSON.stringify(value)); } catch { /* Storage can be disabled by the shopper. */ }
}
function cleanCart(value) {
  const cart = {};
  if (value && typeof value === 'object') for (const [id, n] of Object.entries(value))
    if (/^\d+$/.test(id) && Number.isInteger(n) && n > 0 && n <= 99) cart[id] = n;
  return cart;
}
const NO_ADDRESS = { line: '', pincode: '' };
function cleanAddress(value) {
  if (!value || typeof value !== 'object' || !/^\d{0,6}$/.test(value.pincode)) return NO_ADDRESS;
  const address = { line: typeof value.line === 'string' ? value.line.slice(0, 240) : '', pincode: value.pincode };
  return Number.isFinite(value.lat) && Number.isFinite(value.lng) ? { ...address, lat: value.lat, lng: value.lng } : address;
}
const cleanIds = value => Array.isArray(value) ? [...new Set(value.filter(Number.isInteger))] : [];

export default function StoreProvider({ products: pageProducts, stores: pageStores, children }) {
  const [catalog, setCatalog] = useState({ products: pageProducts || [], stores: pageStores || [] });
  const [cart, setCart] = useState({});
  const [saved, setSaved] = useState([]);
  const [storeId, setStoreId] = useState(null);
  const [address, setAddress] = useState(NO_ADDRESS);
  const [loaded, setLoaded] = useState(false);
  const [panel, setPanel] = useState(null);
  const requested = useRef(false);

  // Pages without catalog props (such as 404) keep the last catalog, or load it once.
  const products = pageProducts || catalog.products;
  const stores = pageStores || catalog.stores;
  useEffect(() => {
    if (pageProducts) { setCatalog({ products: pageProducts, stores: pageStores }); return; }
    if (catalog.products.length || requested.current) return;
    requested.current = true;
    fetch('/api/storefront').then(r => r.ok ? r.json() : null).then(data => data && setCatalog(data)).catch(() => {});
  }, [pageProducts, pageStores, catalog.products.length]);

  useEffect(() => {
    const load = () => {
      setCart(cleanCart(readSaved('basket')));
      setSaved(cleanIds(readSaved('favourites')));
      setStoreId(readSaved('store'));
      setAddress(cleanAddress(readSaved('address')));
    };
    load();
    setLoaded(true);
    const sync = event => { if (event.key === null || ['bkd-basket', 'bkd-favourites', 'bkd-store', 'bkd-address'].includes(event.key)) load(); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  useEffect(() => { if (loaded) writeSaved('basket', cart); }, [cart, loaded]);
  useEffect(() => { if (loaded) writeSaved('favourites', saved); }, [saved, loaded]);
  useEffect(() => { if (loaded && storeId !== null) writeSaved('store', storeId); }, [storeId, loaded]);

  useEffect(() => { if (loaded) writeSaved('address', address); }, [address, loaded]);

  const value = useMemo(() => {
    const items = products.filter(p => cart[p.id]).map(product => ({ product, quantity: cart[product.id] }));
    const store = stores.find(s => s.id === storeId) || stores[0] || null;
    const total = items.reduce((n, i) => n + i.product.price * i.quantity, 0);
    return {
      address, saveAddress: value => setAddress(cleanAddress(value)), quote: deliveryQuote(store, address, total),
      products, stores, cart, saved, loaded, panel, setPanel, setStoreId, items,
      store, total,
      count: items.reduce((n, i) => n + i.quantity, 0),
      mrpTotal: items.reduce((n, i) => n + Math.max(i.product.mrp, i.product.price) * i.quantity, 0),
      adjust: (id, delta) => setCart(old => cleanCart({ ...old, [id]: Math.min(99, (old[id] || 0) + delta) })),
      addMany: list => setCart(old => {
        const next = { ...old };
        for (const { id, quantity } of list) next[id] = Math.min(99, (next[id] || 0) + quantity);
        return cleanCart(next);
      }),
      clearCart: () => setCart({}),
      toggleSaved: id => setSaved(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id])
    };
  }, [products, stores, cart, saved, loaded, panel, storeId, address]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
