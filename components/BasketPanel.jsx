import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import AddressPanel from './AddressPanel';
import Icon from './Icon';
import Quantity from './Quantity';
import StoreFinder from './StoreFinder';
import { useStore } from './StoreProvider';
import { MAX_KM } from '../lib/delivery.mjs';
import { money, productHref } from '../lib/format';

export function skipAddress() {
  try { sessionStorage.setItem('bkd-address-asked', '1'); } catch { /* The prompt simply appears again next time. */ }
}

export function BillDetails({ pickup = false }) {
  const { total, mrpTotal, quote, setPanel } = useStore();
  return <><dl className="bill">
    <div><dt>Item total (MRP)</dt><dd>{money(mrpTotal)}</dd></div>
    {mrpTotal > total && <div className="bill-save"><dt>Product discount</dt><dd>−{money(mrpTotal - total)}</dd></div>}
    {pickup ? <div><dt>Store pickup</dt><dd>FREE</dd></div>
      : quote.status === 'ok' ? <div><dt>Delivery charge ({quote.km} km)</dt><dd>{quote.fee ? money(quote.fee) : <><del>{money(quote.baseFee)}</del> <b className="bill-save">FREE</b></>}</dd></div>
      : <div><dt>Delivery charge</dt><dd>{quote.status === 'far' ? 'Over ' + MAX_KM + ' km, pickup only' : <button type="button" className="textbtn" onClick={() => setPanel('address')}>Set your address</button>}</dd></div>}
    <div className="bill-total"><dt>Estimated total</dt><dd>{money(total + (pickup ? 0 : quote.fee))}</dd></div>
  </dl>
  {!pickup && quote.status === 'ok' && quote.moreForFree > 0 && <p className="free-nudge">Add {money(quote.moreForFree)} more for free delivery</p>}</>;
}

export default function BasketPanel() {
  const { panel, setPanel, items, stores, store, setStoreId, clearCart, total, mrpTotal } = useStore();
  const dialog = useRef(null);
  const router = useRouter();
  useEffect(() => {
    if (panel && !dialog.current.open) dialog.current.showModal();
    if (!panel && dialog.current.open) dialog.current.close();
  }, [panel]);
  useEffect(() => {
    const close = () => setPanel(null);
    router.events.on('routeChangeStart', close);
    return () => router.events.off('routeChangeStart', close);
  }, [router.events, setPanel]);
  const close = () => { if (panel === 'address') skipAddress(); setPanel(null); };

  return <dialog ref={dialog} className={panel === 'address' ? 'centred' : undefined} aria-labelledby="dialogTitle" onCancel={() => { if (panel === 'address') skipAddress(); }} onClose={() => setPanel(null)} onClick={event => {
    if (event.target !== dialog.current) return;
    const box = dialog.current.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close();
  }}>
    <div className="dialoghead"><h2 id="dialogTitle">{{ store: 'Choose your store', address: 'Where should we deliver?' }[panel] || 'My basket'}</h2><button className="close" aria-label="Close dialog" onClick={close}><Icon name="x"/></button></div>
    {panel === 'address' ? <AddressPanel onDone={close}/> : panel === 'store' ? <>
      <StoreFinder stores={stores}>{found => found.map(s => <button className="row storebtn" key={s.id} aria-pressed={s.id === store?.id} onClick={() => { setStoreId(s.id); close(); }}>
        <div><b>{s.name}</b><small>{s.address}</small></div><span aria-hidden="true">{s.id === store?.id ? '✓' : '→'}</span>
      </button>)}</StoreFinder>
      <p><Link className="textbtn" href="/stores">Store addresses and phone numbers →</Link></p>
    </> : items.length ? <>
      {mrpTotal > total && <p className="basket-savings">You save {money(mrpTotal - total)} against MRP on this basket</p>}
      {items.map(({ product: p }) => <div className="row" key={p.id}>
        <img src={p.image} alt=""/><div><Link href={productHref(p)}><b>{p.name}</b></Link><small>{p.size} · {money(p.price)}</small></div><Quantity product={p}/>
      </div>)}
      <BillDetails/>
      <Link className="primary wide" href="/checkout" onClick={close}>Continue to checkout <Icon name="arrow"/></Link>
      <button className="textbtn clear" onClick={clearCart}>Empty basket</button>
    </> : <div className="empty"><h3>Your basket is empty</h3><p>Add a few essentials to start your shopping list.</p><Link className="primary" href="/categories" onClick={close}>Explore groceries →</Link></div>}
  </dialog>;
}
