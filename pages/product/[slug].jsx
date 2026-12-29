import Link from 'next/link';
import Quantity from '../../components/Quantity';
import { DietMark, ProductRail, SaveButton } from '../../components/ProductCard';
import { Breadcrumbs, Seo } from '../../components/Layout';
import { useStore } from '../../components/StoreProvider';
import { articles } from '../../content/journal';
import { categoryHref, isMainPack, money, packsOf, percentOff, productHref, unitPrice } from '../../lib/format';
import { withStorefront } from '../../lib/storefront';

export const getServerSideProps = withStorefront(({ params }, { products }) => {
  const id = /-(\d+)$/.exec(params.slug)?.[1];
  const product = products.find(p => String(p.id) === id);
  if (!product) return { notFound: true };
  const href = productHref(product);
  return href === '/product/' + params.slug ? { product } : { redirect: { destination: href, permanent: false } };
});

export default function Product({ product }) {
  const { products, store } = useStore();
  const packs = packsOf(product, products);
  const off = percentOff(product);
  const unit = unitPrice(product);
  const root = product.parent ?? product.id;
  const similar = products.filter(p => isMainPack(p) && p.category === product.category && p.id !== root).slice(0, 10);
  const stories = articles.filter(a => a.items.includes(root));
  const diet = { veg: 'Vegetarian', egg: 'Contains egg' }[product.diet];
  const facts = [['Product type', product.type], ['Pack size', product.size], ['Category', product.category], ['Dietary preference', diet], ['Storage', product.storage], ['Best before', 'See the date printed on the pack or ask the store']].filter(([, value]) => value);
  return <>
    <Seo title={product.name + ', ' + product.size + ' | Baniya Ki Dukan'} description={product.description}/>
    <Breadcrumbs trail={[[product.category, categoryHref(product.category)], [product.name]]}/>
    <div className="product">
      <div className="product-photo">{off > 0 && <span className="deal">{off}% OFF</span>}<SaveButton product={product}/><img src={product.image} alt={product.name}/></div>
      <div className="product-info">
        <span className="card-type"><DietMark diet={product.diet}/>{product.type || product.category}</span>
        <h1>{product.name}</h1><p className="muted">{product.size}</p>
        {packs.length > 1 && <div className="packs"><h2>Choose a pack size</h2><div>{packs.map(p => <Link key={p.id} href={productHref(p)} scroll={false} replace aria-current={p.id === product.id ? 'true' : undefined}>
          <b>{p.size}</b><span>{money(p.price)}</span>{unitPrice(p) && <small>{unitPrice(p)}</small>}</Link>)}</div></div>}
        <div className="buy"><div><p className="big-price">{money(product.price)}{off > 0 && <> <del>MRP {money(product.mrp)}</del></>}</p>
          <small>{[unit, off > 0 && 'You save ' + money(product.mrp - product.price)].filter(Boolean).join(' · ') || 'Sold at MRP'}</small></div><Quantity product={product} large/></div>
        {store && <p className="store-note">Ordering from <b>{store.name}</b>. The store confirms stock and price on the call.</p>}
        {product.highlights?.length > 0 && <><h2>Highlights</h2><ul className="highlights">{product.highlights.map(h => <li key={h}>{h}</li>)}</ul></>}
        {product.description && <><h2>About this product</h2><p>{product.description}</p></>}
        <h2>Product details</h2><table className="facts"><tbody>{facts.map(([label, value]) => <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>)}</tbody></table>
        <p className="note">Product photo is illustrative. Always read the label on the pack before use.</p>
      </div>
    </div>
    {stories.length > 0 && <section className="used-in"><h2>Used in the journal</h2><div className="chips">{stories.map(s => <Link key={s.slug} href={'/journal/' + s.slug}>{s.title}</Link>)}</div></section>}
    <ProductRail title={'More in ' + product.category} href={categoryHref(product.category)} products={similar}/>
  </>;
}
