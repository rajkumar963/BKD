import Shop from '../components/Shop';
import { Seo } from '../components/Layout';
import { articles } from '../content/journal';
import { withStorefront } from '../lib/storefront';

// Older article links used /?guide=slug, so they now lead to the article itself.
export const getServerSideProps = withStorefront(({ query }) =>
  articles.some(a => a.slug === query.guide) ? { redirect: { destination: '/journal/' + query.guide, permanent: false } } : {});

export default function Home() {
  return <><Seo title="Baniya Ki Dukan | Your neighbourhood grocery store" description="Browse grocery essentials, discover offers and find your local Baniya Ki Dukan store in Delhi."/><Shop/></>;
}
