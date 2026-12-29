import Link from 'next/link';
import Shelf from '../components/Shelf';
import { Breadcrumbs, Seo } from '../components/Layout';
import { useStore } from '../components/StoreProvider';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront();
export default function Saved() {
  const { products, saved, loaded } = useStore();
  return <><Seo title="Saved items | Baniya Ki Dukan" noindex/><Breadcrumbs trail={[['Saved items']]}/>
    <Shelf title="Saved items" items={products.filter(p => saved.includes(p.id))}
      empty={loaded ? <div className="empty"><p>Nothing saved yet. Tap the heart on a product to keep it here.</p><Link className="primary" href="/categories">Browse groceries →</Link></div> : <p>Loading your saved items…</p>}/></>;
}
