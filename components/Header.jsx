import Link from 'next/link';
import Icon from './Icon';
import SearchBox from './SearchBox';
import { useStore } from './StoreProvider';
import { areaOf } from '../lib/delivery.mjs';
import { categoryHref, listCategories, money } from '../lib/format';

export const directory = 'https://www.baniyaindia.com/our-stores.php';

export function Brand() {
  return <Link className="brand" href="/"><img src="/assets/logo.jpg" alt=""/><span>Baniya Ki Dukan</span></Link>;
}

export default function Header() {
  const { store, address, products, count, total, setPanel } = useStore();
  return <header className="site-header">
    <div className="top"><div className="wrap">
      <span>Delhi’s neighbourhood grocery store</span>
      <div><Link href="/stores"><Icon name="store"/> Our stores</Link><a href="tel:+918448187200"><Icon name="phone"/> 84481 87200</a></div>
    </div></div>
    <div className="mast wrap">
      <Brand/>
      <button className="location" onClick={() => setPanel('address')}><Icon name="pin"/><span><small>{address.pincode && store ? 'From ' + store.name : 'Deliver to'}</small><b>{address.pincode ? [address.pincode, areaOf(address.pincode)].filter(Boolean).join(' ') : 'Set your address'}</b></span><Icon name="down"/></button>
      <SearchBox/>
      <button className="basket" aria-label={'My basket, ' + count + (count === 1 ? ' item' : ' items')} onClick={() => setPanel('basket')}><Icon name="bag"/><span className="basket-text">{count ? money(total) : 'My basket'}</span> <b>{count}</b></button>
    </div>
    <nav aria-label="Main"><div className="wrap navinner">
      <Link href="/categories" className="navall"><Icon name="grid"/> All categories</Link>
      <div id="navlinks">{listCategories(products).slice(0, 5).map(p => <Link key={p.category} href={categoryHref(p.category)}>{p.category}</Link>)}</div>
      <Link className="navjournal" href="/journal">Journal</Link>
      <Link className="offers" href="/offers"><Icon name="tag"/> Offers</Link>
    </div></nav>
  </header>;
}
