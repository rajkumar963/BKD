import ProductCard from '../../components/ProductCard';
import { StoryGrid } from '../../components/Journal';
import { Breadcrumbs, Seo } from '../../components/Layout';
import { useStore } from '../../components/StoreProvider';
import { articles, readingTime } from '../../content/journal';
import { withStorefront } from '../../lib/storefront';

export const getServerSideProps = withStorefront(({ params }) => {
  const story = articles.find(a => a.slug === params.slug);
  return story ? { story } : { notFound: true };
});
export default function Story({ story }) {
  const { products, addMany, setPanel } = useStore();
  const items = story.items.map(id => products.find(p => p.id === id)).filter(Boolean);
  return <>
    <Seo title={story.title + ' | BKD Kitchen Journal'} description={story.summary}/>
    <Breadcrumbs trail={[['Kitchen journal', '/journal'], [story.title]]}/>
    <article className="reading"><small>{story.type} · {readingTime(story)} min read</small><h1>{story.title}</h1><p className="intro">{story.summary}</p>
      <img className="cover" src={'/media/' + story.image + '.webp'} alt=""/>
      {story.sections.map(([heading, body]) => <section key={heading}><h2>{heading}</h2><p>{body}</p></section>)}
    </article>
    {items.length > 0 && <section className="shop-story"><div className="sectionhead"><h2>Shop this article</h2>
      <button className="primary" onClick={() => { addMany(items.map(p => ({ id: p.id, quantity: 1 }))); setPanel('basket'); }}>Add all {items.length} items</button></div>
      <div className="product-grid wide-grid">{items.map(p => <ProductCard key={p.id} product={p}/>)}</div></section>}
    <section className="journal"><div className="sectionhead"><h2>Keep reading</h2></div><StoryGrid stories={articles.filter(a => a.slug !== story.slug).slice(0, 3)}/></section>
  </>;
}
