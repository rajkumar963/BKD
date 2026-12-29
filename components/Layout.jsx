import { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Header from './Header';
import Footer from './Footer';
import BasketPanel from './BasketPanel';
import Icon from './Icon';
import { useStore } from './StoreProvider';
import { money } from '../lib/format';

export function Seo({ title, description, noindex }) {
  return <Head>
    <title>{title}</title>
    {description && <meta key="description" name="description" content={description}/>}
    {noindex && <meta key="robots" name="robots" content="noindex"/>}
  </Head>;
}
export function Breadcrumbs({ trail }) {
  return <nav className="crumbs" aria-label="Breadcrumb"><ol><li><Link href="/">Home</Link></li>
    {trail.map(([label, href], i) => <li key={label} aria-current={i === trail.length - 1 ? 'page' : undefined}>{href ? <Link href={href}>{label}</Link> : label}</li>)}
  </ol></nav>;
}

const tabs = [['/', 'Home', 'store'], ['/categories', 'Categories', 'grid'], ['/offers', 'Offers', 'tag'], ['/saved', 'Saved', 'heart'], ['/journal', 'Journal', 'book']];

export default function Layout({ children }) {
  const { count, total, setPanel, loaded, address } = useStore();
  const { pathname } = useRouter();
  // Ask for the address once per visit, but never on top of checkout, an order or the privacy page.
  useEffect(() => {
    if (!loaded || address.pincode || ['/checkout', '/order/[token]', '/orders', '/privacy', '/404'].includes(pathname)) return;
    try { if (sessionStorage.getItem('bkd-address-asked')) return; } catch { return; }
    setPanel(current => current || 'address');
  }, [loaded, address.pincode, pathname, setPanel]);
  const showBar = count > 0 && pathname !== '/checkout';
  return <div className={showBar ? 'site has-bar' : 'site'}>
    <a className="skip" href="#main">Skip to content</a>
    <Header/>
    <main id="main" className="wrap" tabIndex={-1}>{children}</main>
    <Footer/>
    {showBar && <button className="cart-bar" onClick={() => setPanel('basket')}><span><b>{count} {count === 1 ? 'item' : 'items'}</b> · {money(total)}</span><span>View basket <Icon name="arrow"/></span></button>}
    <nav className="tabs" aria-label="Quick links">{tabs.map(([href, label, icon]) => <Link key={href} href={href} aria-current={pathname === href ? 'page' : undefined}><Icon name={icon}/>{label}</Link>)}</nav>
    <BasketPanel/>
    <span className="sr" aria-live="polite">{count} items in basket</span>
  </div>;
}
