import { useState } from 'react';
import { StoryGrid } from '../../components/Journal';
import { Breadcrumbs, Seo } from '../../components/Layout';
import { articles } from '../../content/journal';
import { withStorefront } from '../../lib/storefront';

export const getServerSideProps = withStorefront();
const types = ['All', ...new Set(articles.map(a => a.type))];
export default function JournalIndex() {
  const [type, setType] = useState('All');
  return <><Seo title="Kitchen journal | Baniya Ki Dukan" description="Recipes, storage tips and shopping guides from the BKD kitchen journal."/>
    <Breadcrumbs trail={[['Kitchen journal']]}/><h1 className="page-title">The BKD kitchen journal</h1><p className="page-intro">Simple recipes, storage tips and smarter ways to shop.</p>
    <div className="chips" role="group" aria-label="Filter articles">{types.map(t => <button key={t} aria-pressed={t === type} onClick={() => setType(t)}>{t}</button>)}</div>
    <StoryGrid heading="h2" stories={articles.filter(a => type === 'All' || a.type === type)}/></>;
}
