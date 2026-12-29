import Link from 'next/link';
import Icon from '../../components/Icon';
import { Breadcrumbs, Seo } from '../../components/Layout';
import { useStore } from '../../components/StoreProvider';
import { money } from '../../lib/format';
import { apiOrigin, withStorefront } from '../../lib/storefront';

export const getServerSideProps = withStorefront(async ({ params, res }) => {
  res.setHeader('Cache-Control', 'private, no-store');
  try {
    const response = await fetch(apiOrigin() + '/api/orders/' + encodeURIComponent(params.token), { signal: AbortSignal.timeout(7000) });
    if (response.status === 404) return { notFound: true };
    if (!response.ok) throw new Error('Order unavailable');
    return { order: await response.json() };
  } catch { res.statusCode = 503; return { unavailable: true }; }
});
export default function Order({ order }) {
  const { products, addMany, setPanel } = useStore();
  const available = order.items.filter(i => products.some(p => p.id === i.id));
  const date = new Date(order.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
  return <><Seo title={'Order request ' + order.reference + ' | Baniya Ki Dukan'} noindex/><Breadcrumbs trail={[['My order requests', '/orders'], [order.reference]]}/>
    <div className="receipt">
      <h1 className="page-title">One more step, {order.name.split(' ')[0]}</h1>
      <p className="page-intro">Your request is saved. Call the {order.store.name} store and share this reference to confirm your order.</p>
      <div className="reference"><span><small>Reference number</small><b>{order.reference}</b></span><a className="primary" href={'tel:+91' + order.store.phone}><Icon name="phone"/> Call {order.store.phone.replace(/(\d{5})/, '$1 ')}</a></div>
      <p className="muted" suppressHydrationWarning>{date} · {order.fulfilment === 'delivery' ? 'Home delivery' : 'Store pickup'} · {order.store.name}, {order.store.address}</p>
      {order.items.map(i => <div className="row" key={i.id}><img src={i.image} alt=""/><div><b>{i.name}</b><small>{i.size} · {i.quantity} × {money(i.price)}</small></div><b>{money(i.price * i.quantity)}</b></div>)}
      <dl className="bill">{order.savings > 0 && <div className="bill-save"><dt>Saved against MRP</dt><dd>{money(order.savings)}</dd></div>}<div><dt>Items</dt><dd>{money(order.total)}</dd></div>{order.deliveryFee !== null && order.fulfilment === 'delivery' && <div><dt>Delivery ({order.distanceKm} km)</dt><dd>{order.deliveryFee ? money(order.deliveryFee) : 'FREE'}</dd></div>}<div className="bill-total"><dt>Estimated total</dt><dd>{money(order.payable)}</dd></div></dl>
      <div className="actions">{available.length > 0 && <button className="add" onClick={() => { addMany(available.map(({ id, quantity }) => ({ id, quantity }))); setPanel('basket'); }}>Add these items again</button>}<Link className="textbtn" href="/">Keep shopping →</Link></div>
    </div></>;
}
