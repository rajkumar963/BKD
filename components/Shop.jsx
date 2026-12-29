import { Fragment } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Hero from './Hero';
import Icon from './Icon';
import Journal from './Journal';
import { ProductRail } from './ProductCard';
import { useStore } from './StoreProvider';
import { questions } from '../content/help';
import { categoryHref, isMainPack, listCategories, percentOff, productHref } from '../lib/format';

export function CategoryTiles() {
  const { products } = useStore();
  return <div className="aisles">{listCategories(products).map(p => <Link className="aisle" key={p.category} href={categoryHref(p.category)}>
    <span className="tile" style={{ '--tint': p.tint }}><img src={p.categoryImage} alt=""/></span>{p.category}
  </Link>)}</div>;
}
export function Questions({ limit }) {
  return questions.slice(0, limit).map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>);
}

const cards = [
  ['first-aid', 'Health & First Aid', 'First aid at your doorstep', 'Bandages, sanitiser, masks & more', '/media/promo-firstaid.webp'],
  ['pets', 'Pet Care', 'Pet care supplies at your door', 'Food, treats & bath time', '/media/promo-pets.webp'],
  ['baby', 'Baby Care', 'No time for a diaper run?', 'Get baby care essentials', '/media/promo-baby.webp']
];
function PromoCards() {
  return <section className="promo-cards" aria-label="Shop first aid, pet care and baby care">{cards.map(([key, category, title, copy, image]) =>
    <Link key={key} className={'promo-card promo-' + key} href={categoryHref(category)}><div><h2>{title}</h2><p>{copy}</p><span>Order Now</span></div><img src={image} alt="" loading="lazy"/></Link>)}</section>;
}

export default function Shop() {
  const router = useRouter();
  const { products, stores, saved } = useStore();
  const main = products.filter(isMainPack);
  const deals = main.filter(p => percentOff(p) > 0).sort((a, b) => percentOff(b) - percentOff(a)).slice(0, 10);
  return <>
    <Hero products={main} onShop={(_, offers) => router.push(offers ? '/offers' : '/categories')} onProduct={product => router.push(productHref(product))}/>
    <section id="categories">
      <div className="sectionhead"><h2>Shop by category</h2><Link className="textbtn" href="/categories">Browse all <Icon name="arrow"/></Link></div>
      <CategoryTiles/>
    </section>
    <ProductRail id="products" title="Today’s best discounts" products={deals} href="/offers"/>
    <ProductRail title="Your saved items" products={products.filter(p => saved.includes(p.id)).slice(0, 10)} href="/saved"/>
    <section className="promos" aria-label="Featured aisles">
      <Link href={categoryHref('Fruits & Vegetables')} style={{ '--tint': '#dcebc2' }}><div><h2>Fresh from the sabzi aisle</h2><p>Aloo, gajar, shimla mirch and seasonal fruit.</p><span>Shop fresh →</span></div><img src="/assets/aisle-0.webp" alt="" loading="lazy"/></Link>
      <Link href={categoryHref('Atta, Rice & Dal')} style={{ '--tint': '#f3e2bd' }}><div><h2>Fill the ration shelf</h2><p>Atta, rice, dal and rajma in family packs.</p><span>Shop staples →</span></div><img src="/assets/aisle-2.webp" alt="" loading="lazy"/></Link>
      <Link href={categoryHref('Home Care')} style={{ '--tint': '#cfe8e6' }}><div><h2>A cleaner home</h2><p>Laundry, dishes, floors and glass sorted.</p><span>Shop home care →</span></div><img src="/assets/aisle-7.webp" alt="" loading="lazy"/></Link>
    </section>
    {listCategories(products).map(({ category }, i) => <Fragment key={category}>{i === 2 && <PromoCards/>}<ProductRail title={category} href={categoryHref(category)} products={main.filter(p => p.category === category)}/></Fragment>)}
    <section className="steps" aria-labelledby="steps-title"><h2 id="steps-title">How ordering works</h2><ol>
      <li><b>Fill your basket</b><p>Pick your nearest BKD store and add what you need.</p></li>
      <li><b>Send a request</b><p>Choose delivery or pickup and get a reference number.</p></li>
      <li><b>Call to confirm</b><p>The store checks stock, your address and timing with you.</p></li>
    </ol></section>
    <Journal/>
    <section className="store-strip"><div className="sectionhead"><h2>{stores.length} stores across Delhi</h2><Link className="textbtn" href="/stores">View all stores →</Link></div>
      <div className="store-chips">{stores.slice(0, 10).map(s => <a key={s.id} href={'tel:+91' + s.phone}><Icon name="phone"/><span><b>{s.name}</b><small>{s.address}</small></span></a>)}</div></section>
    <section id="help" className="help-section"><div><h2>Shopping questions</h2><p><Link className="textbtn" href="/help">See all answers →</Link></p></div><div><Questions limit={3}/></div></section>
  </>;
}
