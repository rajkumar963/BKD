import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Breadcrumbs, Seo } from '../components/Layout';
import { readSaved } from '../components/StoreProvider';
import { money } from '../lib/format';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront();
export default function Orders() {
  const [orders, setOrders] = useState(null);
  useEffect(() => { const list = readSaved('orders'); setOrders(Array.isArray(list) ? list.filter(o => o && typeof o.token === 'string' && Number.isFinite(o.total)) : []); }, []);
  return <><Seo title="My order requests | Baniya Ki Dukan" noindex/><Breadcrumbs trail={[['My order requests']]}/><h1 className="page-title">My order requests</h1><p className="page-intro">Requests sent from this browser.</p>
    {!orders ? <p>Loading…</p> : orders.length ? <div className="receipt">{orders.map(o => <Link className="row" key={o.token} href={'/order/' + o.token}><div><b>{o.reference}</b><small>{new Date(o.createdAt).toLocaleDateString('en-IN', { dateStyle: 'medium' })} · {o.store}</small></div><b>{money(o.total)} →</b></Link>)}</div>
      : <div className="empty"><p>You have not sent an order request yet.</p><Link className="primary" href="/categories">Start shopping →</Link></div>}</>;
}
