import Link from 'next/link';
import Shelf from '../components/Shelf';
import { Breadcrumbs, Seo } from '../components/Layout';
import { useStore } from '../components/StoreProvider';
import { searchProducts } from '../lib/format';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront(({ query }) => ({ query: typeof query.q === 'string' ? query.q.slice(0, 100) : '' }));
const ideas = ['Aloo', 'Doodh', 'Atta', 'Chai', 'Paneer', 'Biscuits', 'Shampoo'];
export default function Search({ query }) {
  const { products } = useStore();
  const term = query.trim();
  return <><Seo title={(term ? 'Results for ' + term : 'Search') + ' | Baniya Ki Dukan'} noindex/><Breadcrumbs trail={[['Search']]}/>
    <Shelf key={term} title={term ? 'Results for “' + term + '”' : 'Search groceries'} items={searchProducts(products, term)}
      empty={<div className="empty"><p>{term ? 'No groceries match that search. Check the spelling or try one of these:' : 'Type a product name above, or try one of these:'}</p>
        <div className="chips">{ideas.map(i => <Link key={i} href={'/search?q=' + i}>{i}</Link>)}</div></div>}/></>;
}
