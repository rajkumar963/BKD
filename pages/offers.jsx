import Shelf from '../components/Shelf';
import { Breadcrumbs, Seo } from '../components/Layout';
import { useStore } from '../components/StoreProvider';
import { isMainPack, percentOff } from '../lib/format';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront();
export default function Offers() {
  const { products } = useStore();
  const items = products.filter(p => isMainPack(p) && percentOff(p) > 0).sort((a, b) => percentOff(b) - percentOff(a));
  return <><Seo title="Grocery offers | Baniya Ki Dukan" description="Groceries priced below MRP at Baniya Ki Dukan, sorted by discount."/>
    <Breadcrumbs trail={[['Offers']]}/><Shelf title="Grocery offers" intro="Everything priced below MRP, with the biggest discounts first." items={items} empty={<p>There are no offers right now.</p>}/></>;
}
