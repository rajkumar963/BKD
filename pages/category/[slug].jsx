import Shelf from '../../components/Shelf';
import { Breadcrumbs, Seo } from '../../components/Layout';
import { useStore } from '../../components/StoreProvider';
import { isMainPack, listCategories, slugify } from '../../lib/format';
import { withStorefront } from '../../lib/storefront';

export const getServerSideProps = withStorefront(({ params }, { products }) => {
  const match = listCategories(products).find(p => slugify(p.category) === params.slug);
  return match ? { category: match.category } : { notFound: true };
});
export default function Category({ category }) {
  const { products } = useStore();
  return <><Seo title={category + ' | Baniya Ki Dukan'} description={'Shop ' + category.toLowerCase() + ' with pack sizes, prices and offers at Baniya Ki Dukan, Delhi.'}/>
    <Breadcrumbs trail={[['All categories', '/categories'], [category]]}/>
    <Shelf key={category} title={category} current={category} items={products.filter(p => isMainPack(p) && p.category === category)}/></>;
}
