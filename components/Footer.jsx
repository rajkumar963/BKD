import Link from 'next/link';
import { Brand, directory } from './Header';
import { useStore } from './StoreProvider';
import { categoryHref, listCategories } from '../lib/format';

export default function Footer() {
  const { products, stores } = useStore();
  const categories = listCategories(products);
  return <footer className="market-footer">
    <div className="wrap footer-grid">
      <div className="footer-about"><Brand/><p>Your neighbourhood grocery store in Delhi. Fresh produce, pantry staples and home essentials under one roof.</p>
        <a className="care-number" href="tel:+918448187200">84481 87200</a><p>Customer care · 10 am–7 pm</p><a href="mailto:Info@baniyaindia.com">Info@baniyaindia.com</a></div>
      {categories.length > 0 && <div><h2>Categories</h2>{categories.map(p => <Link key={p.category} href={categoryHref(p.category)}>{p.category}</Link>)}</div>}
      <div><h2>Shop</h2><Link href="/offers">Offers</Link><Link href="/saved">Saved items</Link><Link href="/orders">My order requests</Link><Link href="/journal">Kitchen journal</Link></div>
      <div><h2>Help</h2><Link href="/about">About BKD</Link><Link href="/help">Shopping questions</Link><Link href="/delivery">Delivery charges</Link><Link href="/stores">Our stores</Link><Link href="/privacy">Privacy</Link><a href={directory}>Store directory ↗</a></div>
      {stores.length > 0 && <div><h2>Call a store</h2>{stores.slice(0, 7).map(s => <a key={s.id} href={'tel:+91' + s.phone}>{s.name}</a>)}{stores.length > 7 && <Link href="/stores">All {stores.length} stores →</Link>}</div>}
    </div>
    <div className="wrap footer-base"><span>© {new Date().getFullYear()} Baniya Ki Dukan Private Limited</span><span>Sample selection and prices. The store confirms availability and the final bill.</span></div>
  </footer>;
}
