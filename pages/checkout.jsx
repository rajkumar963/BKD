import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { BillDetails } from '../components/BasketPanel';
import Quantity from '../components/Quantity';
import { Breadcrumbs, Seo } from '../components/Layout';
import { readSaved, useStore, writeSaved } from '../components/StoreProvider';
import { areaOf, nearestStore } from '../lib/delivery.mjs';
import { money } from '../lib/format';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront();
const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');

function Field({ name, label, error, as: Tag = 'input', ...props }) {
  return <label className="field"><span>{label}</span><Tag id={'field-' + name} name={name} aria-invalid={Boolean(error)} aria-describedby={error ? name + '-error' : undefined} {...props}/>
    {error && <small className="error" id={name + '-error'}>{error}</small>}</label>;
}

export default function Checkout() {
  const router = useRouter();
  const { items, store, stores, setStoreId, loaded, clearCart, total, address, saveAddress, quote } = useStore();
  const [form, setForm] = useState({ name: '', phone: '', note: '' });
  const [fulfilment, setFulfilment] = useState('delivery');
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const attempt = useRef(null);
  const alert = useRef(null);

  // The same request keeps its id on a retry, so a lost response cannot create two orders.
  const pickup = fulfilment === 'pickup';
  const nearest = nearestStore(stores, address);
  const { line, ...place } = address;
  const payload = { ...form, ...(pickup ? {} : { ...place, address: line }), fulfilment, storeId: store?.id, items: items.map(i => ({ id: i.product.id, quantity: i.quantity })) };
  const fingerprint = JSON.stringify(payload);
  useEffect(() => { attempt.current = null; }, [fingerprint]);
  useEffect(() => {
    const first = ['name', 'phone', 'address', 'pincode'].find(k => errors[k]);
    if (first) document.getElementById('field-' + first)?.focus();
    else if (errors.form) alert.current?.focus();
  }, [errors]);

  const field = name => ({ name, value: form[name], error: errors[name], onChange: event => setForm({ ...form, [name]: event.target.value }) });
  const where = (name, key) => ({ name, value: address[key], error: errors[name], onChange: event => saveAddress({ ...address, [key]: key === 'pincode' ? event.target.value.replace(/\D/g, '') : event.target.value }) });
  async function submit(event) {
    event.preventDefault();
    if (sending) return;
    setSending(true); setErrors({});
    attempt.current ??= newId();
    let result;
    try {
      const response = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...payload, requestId: attempt.current }), signal: AbortSignal.timeout(15000) });
      result = await response.json();
      if (!response.ok) { setErrors(result.errors || { form: 'The order service is unavailable. Please try again or call the store.' }); setSending(false); return; }
    } catch {
      setErrors({ form: 'We could not reach the server. Check your connection and try again.' }); setSending(false); return;
    }
    const history = readSaved('orders');
    writeSaved('orders', [{ token: result.token, reference: result.reference, createdAt: result.createdAt, total: result.payable, store: result.store.name },
      ...(Array.isArray(history) ? history : []).filter(o => o?.token !== result.token)].slice(0, 20));
    setDone(true); clearCart();
    router.replace('/order/' + result.token);
  }

  return <><Seo title="Checkout | Baniya Ki Dukan" noindex/><Breadcrumbs trail={[['Checkout']]}/><h1 className="page-title">Checkout</h1>
    {!loaded || done ? <p>{done ? 'Opening your order…' : 'Loading your basket…'}</p>
      : !items.length ? <div className="empty"><p>Your basket is empty.</p><Link className="primary" href="/categories">Browse groceries →</Link></div>
      : <form className="checkout" onSubmit={submit} noValidate>
        <div className="checkout-form">
          {errors.form && <p className="alert" role="alert" tabIndex={-1} ref={alert}>{errors.form}</p>}
          <fieldset><legend>How would you like to get it?</legend><div className="choices">{[['delivery', 'Home delivery', 'Charge depends on distance from the store'], ['pickup', 'Store pickup', 'No delivery charge']].map(([value, label, hint]) =>
            <label key={value} className="choice"><input type="radio" name="fulfilment" value={value} checked={fulfilment === value} onChange={() => setFulfilment(value)}/><span><b>{label}</b><small>{hint}</small></span></label>)}</div></fieldset>
          <label className="field"><span>Your BKD store</span><select value={store?.id ?? ''} onChange={e => setStoreId(Number(e.target.value))}>{stores.map(s => <option key={s.id} value={s.id}>{s.name} · {s.address}</option>)}</select></label>
          <div className="field-pair"><Field label="Full name" autoComplete="name" maxLength={80} {...field('name')}/><Field label="Mobile number" type="tel" inputMode="tel" autoComplete="tel" maxLength={16} {...field('phone')}/></div>
          {fulfilment === 'delivery' && <><Field label="House number, street and locality" as="textarea" rows={2} autoComplete="street-address" maxLength={240} {...where('address', 'line')}/>
            <Field label="PIN code" inputMode="numeric" autoComplete="postal-code" maxLength={6} {...where('pincode', 'pincode')}/>
            <p className="delivery-note" aria-live="polite">{quote.status === 'ok' ? 'About ' + quote.km + ' km from ' + store.name + '. Delivery ' + (quote.fee ? money(quote.fee) + ', free on orders of ' + money(quote.freeAbove) + ' or more.' : 'is free on this order.')
              : quote.status === 'far' ? store.name + ' is about ' + quote.km + ' km away, too far for delivery.'
              : address.pincode.length === 6 && !areaOf(address.pincode) ? 'We do not deliver to this PIN code yet. Choose store pickup instead.' : 'Enter your PIN code to see the delivery charge.'}
              {nearest && nearest.store.id !== store?.id && <> <button type="button" className="textbtn inline" onClick={() => setStoreId(nearest.store.id)}>Use {nearest.store.name}, {nearest.km} km away</button></>}</p></>}
          <Field label="Note for the store (optional)" as="textarea" rows={2} maxLength={300} {...field('note')}/>
        </div>
        <aside className="summary"><h2>Order summary</h2>
          {items.map(({ product: p }) => <div className="row" key={p.id}><img src={p.image} alt=""/><div><b>{p.name}</b><small>{p.size} · {money(p.price)}</small></div><Quantity product={p}/></div>)}
          <BillDetails pickup={pickup}/>
          <button className="primary wide" disabled={sending}>{sending ? 'Sending…' : 'Send order request · ' + money(total + (pickup ? 0 : quote.fee))}</button>
          <p className="note">No payment is taken here. Your order is confirmed when you call the store. See how we use your details in <Link href="/privacy">Privacy</Link>.</p>
        </aside>
      </form>}</>;
}
