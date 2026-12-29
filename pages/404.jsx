import Link from 'next/link';
import { Seo } from '../components/Layout';

export default function NotFound() {
  return <div className="message"><Seo title="Page not found | Baniya Ki Dukan" noindex/>
    <h1>This shelf is empty</h1><p>We could not find that page. Try searching above, or browse the aisles.</p>
    <Link className="primary" href="/categories">Browse categories →</Link></div>;
}
