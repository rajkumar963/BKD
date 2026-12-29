import Link from 'next/link';
import { Breadcrumbs, Seo } from '../components/Layout';
import { CategoryTiles } from '../components/Shop';
import { useStore } from '../components/StoreProvider';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront();
export default function About() {
  const { stores } = useStore();
  return <><Seo title="About | Baniya Ki Dukan" description="Baniya Ki Dukan is a neighbourhood grocery store in Delhi."/><Breadcrumbs trail={[['About BKD']]}/>
    <article className="reading"><h1>The neighbourhood grocery store, online</h1><p className="intro">Baniya Ki Dukan brings fresh produce, pantry staples and home essentials together for families in Delhi.</p>
      <img className="cover" src="/assets/market.webp" alt="A BKD tote filled with groceries"/>
      <section><h2>Shop the way you already do</h2><p>Build your list here, at your own pace. Then speak to people at your local store, who confirm what is on the shelf, the final bill and when it can reach you.</p></section>
      <section><h2>Find us nearby</h2><p>There are {stores.length} BKD stores across Delhi, from Narela to Uttam Nagar and Bhajanpura.</p><Link className="primary" href="/stores">See our stores →</Link></section></article>
    <section><div className="sectionhead"><h2>What we stock</h2></div><CategoryTiles/></section></>;
}
