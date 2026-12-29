import { useState } from 'react';
import Icon from './Icon';
import { useStore } from './StoreProvider';
import { areaOf, deliveryQuote, nearestPincode, nearestStore } from '../lib/delivery.mjs';
import { money } from '../lib/format';

export default function AddressPanel({ onDone }) {
  const { address, saveAddress, stores, setStoreId, setPanel } = useStore();
  const [draft, setDraft] = useState(address);
  const [message, setMessage] = useState('');
  const [finding, setFinding] = useState(false);
  const complete = /^\d{6}$/.test(draft.pincode);
  const area = areaOf(draft.pincode);
  const nearest = complete && area ? nearestStore(stores, draft) : null;
  const quote = nearest && deliveryQuote(nearest.store, draft, 0);

  function useLocation() {
    if (!navigator.geolocation) { setMessage('This browser cannot share your location. Enter your PIN code instead.'); return; }
    setFinding(true); setMessage('');
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setFinding(false);
      const point = { lat: coords.latitude, lng: coords.longitude };
      const pincode = nearestPincode(point);
      if (!pincode) { setMessage('Your location looks outside our Delhi delivery area. You can still enter a Delhi PIN code.'); return; }
      setDraft(old => ({ ...old, ...point, pincode }));
      setMessage('Location found. Check that the PIN code is right.');
    }, () => { setFinding(false); setMessage('We could not get your location. Enter your PIN code instead.'); }, { timeout: 10000, maximumAge: 60000 });
  }
  function submit(event) {
    event.preventDefault();
    if (!complete) { setMessage('Enter a 6-digit PIN code.'); return; }
    saveAddress({ ...draft, line: draft.line.trim() });
    if (nearest) setStoreId(nearest.store.id);
    onDone();
  }
  return <form className="address-form" onSubmit={submit} noValidate>
    <p className="muted">Tell us where to deliver. We will pick your nearest store and show the delivery charge.</p>
    <button type="button" className="locate" onClick={useLocation} disabled={finding}><Icon name="pin"/>{finding ? 'Finding you…' : 'Use my current location'}</button>
    <label className="field"><span>PIN code</span><input name="pincode" inputMode="numeric" autoComplete="postal-code" maxLength={6} placeholder="For example 110085" value={draft.pincode}
      onChange={event => { setDraft({ ...draft, pincode: event.target.value.replace(/\D/g, '') }); setMessage(''); }}/></label>
    <label className="field"><span>House number, street and locality (optional)</span><textarea name="line" rows={2} autoComplete="street-address" maxLength={240} value={draft.line} onChange={event => setDraft({ ...draft, line: event.target.value })}/></label>
    <div aria-live="polite">
      {message && <p className="address-message">{message}</p>}
      {complete && !area && <p className="address-message">We do not deliver to {draft.pincode} yet. You can still save it and choose store pickup.</p>}
      {quote && <div className="address-result"><Icon name="store"/><div><b>{nearest.store.name} · about {nearest.km} km from {area}</b>
        <small>{quote.status === 'ok' ? 'Delivery ' + money(quote.baseFee) + ', free on orders of ' + money(quote.freeAbove) + ' or more' : 'Too far for home delivery. Store pickup is available.'}</small></div></div>}
    </div>
    <button className="primary wide">Save address</button>
    <div className="address-links"><button type="button" className="textbtn" onClick={() => setPanel('store')}>Choose a store myself</button>
      <button type="button" className="textbtn" onClick={onDone}>{address.pincode ? 'Cancel' : 'Skip for now'}</button></div>
  </form>;
}
