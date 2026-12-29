import { Breadcrumbs, Seo } from '../components/Layout';
import { CategoryTiles } from '../components/Shop';
import { ProductRail } from '../components/ProductCard';
import { useStore } from '../components/StoreProvider';
import { categoryHref, isMainPack, listCategories } from '../lib/format';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront();
export default function Categories() {
  const { products } = useStore();
  return <><Seo title="All categories | Baniya Ki Dukan" description="Browse every grocery aisle at Baniya Ki Dukan, from fresh vegetables to home care."/>
    <Breadcrumbs trail={[['All categories']]}/><h1 className="page-title">All categories</h1><CategoryTiles/>
    {listCategories(products).map(({ category }) => <ProductRail key={category} title={category} href={categoryHref(category)} products={products.filter(p => isMainPack(p) && p.category === category)}/>)}
  </>;
}
