import Link from 'next/link';
import Quantity from './Quantity';
import { useStore } from './StoreProvider';
import { money, packsOf, percentOff, productHref, unitPrice } from '../lib/format';

export function DietMark({ diet }) {
  if (!diet) return null;
  const label = diet === 'egg' ? 'Contains egg' : 'Vegetarian';
  return <span className={'diet ' + diet} role="img" aria-label={label} title={label}/>;
}
export function SaveButton({ product }) {
  const { saved, toggleSaved } = useStore();
  const on = saved.includes(product.id);
  return <button className="save-item" aria-pressed={on} aria-label={'Save ' + product.name} onClick={() => toggleSaved(product.id)}>{on ? '♥' : '♡'}</button>;
}

export default function ProductCard({ product }) {
  const { products } = useStore();
  const off = percentOff(product);
  const packs = packsOf(product, products).length;
  const unit = unitPrice(product);
  return <article className="card product-card">
    {off > 0 && <span className="deal">{off}% OFF</span>}
    <SaveButton product={product}/>
    <Link className="card-link" href={productHref(product)}>
      <span className="card-photo"><img loading="lazy" src={product.image} alt="" width="314" height="314"/></span>
      <span className="card-type"><DietMark diet={product.diet}/>{product.type || product.category}</span>
      <h3>{product.name}</h3>
    </Link>
    <p className="card-size">{product.size}{packs > 1 && <Link href={productHref(product)}>{packs} pack sizes</Link>}</p>
    <div className="line">
      <span className="price"><b>{money(product.price)}</b>{off > 0 && <del>{money(product.mrp)}</del>}{unit && <small>{unit}</small>}</span>
      <Quantity product={product}/>
    </div>
  </article>;
}

export function ProductRail({ title, products, href, id }) {
  if (!products.length) return null;
  return <section className="rail" id={id}>
    <div className="sectionhead"><h2>{title}</h2>{href && <Link className="textbtn" href={href} aria-label={'See all: ' + title}>See all →</Link>}</div>
    <div className="rail-track" tabIndex={0} role="group" aria-label={title}>{products.map(p => <ProductCard key={p.id} product={p}/>)}</div>
  </section>;
}
