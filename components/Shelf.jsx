import { useState } from 'react';
import Link from 'next/link';
import ProductCard from './ProductCard';
import { useStore } from './StoreProvider';
import { categoryHref, listCategories, percentOff } from '../lib/format';

const sorters = {
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  savings: (a, b) => percentOff(b) - percentOff(a),
  name: (a, b) => a.name.localeCompare(b.name)
};

// Give this a `key` when the listing changes, so filters start fresh.
export default function Shelf({ title, intro, items, current, empty }) {
  const { products } = useStore();
  const [sort, setSort] = useState('featured');
  const [deals, setDeals] = useState(false);
  const [limit, setLimit] = useState(16);
  const shown = items.filter(p => !deals || percentOff(p) > 0);
  if (sorters[sort]) shown.sort(sorters[sort]);
  return <div className="listing">
    <aside><nav aria-label="Categories">{listCategories(products).map(p => <Link key={p.category} href={categoryHref(p.category)} aria-current={p.category === current ? 'page' : undefined}>
      <span className="aside-photo" style={{ '--tint': p.tint }}><img src={p.categoryImage} alt=""/></span>{p.category}</Link>)}</nav></aside>
    <section className="listing-main">
      <h1 className="page-title">{title}</h1>{intro && <p className="page-intro">{intro}</p>}
      {items.length > 0 && <div className="shelf-tools">
        <span aria-live="polite">{shown.length} {shown.length === 1 ? 'product' : 'products'}</span>
        <button className="saved-filter" aria-pressed={deals} onClick={() => setDeals(!deals)}>On offer</button>
        <label>Sort by <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="savings">Biggest discount</option><option value="name">Name: A to Z</option>
        </select></label>
      </div>}
      {shown.length ? <div className="product-grid">{shown.slice(0, limit).map(p => <ProductCard key={p.id} product={p}/>)}</div>
        : items.length ? <p>Nothing on offer in this selection right now.</p> : empty}
      {shown.length > limit && <button className="load-products" onClick={() => setLimit(limit + 16)}>Show more products ({shown.length - limit}) ↓</button>}
    </section>
  </div>;
}
