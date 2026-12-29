import { useState } from 'react';
import { searchStores } from '../lib/format';

export default function StoreFinder({ stores, children }) {
  const [query, setQuery] = useState('');
  const found = searchStores(stores, query);
  return <>
    <label className="field store-finder"><span>Find a store by area or PIN code</span><input type="search" value={query} placeholder="Try Rohini or 110086" onChange={event => setQuery(event.target.value)}/></label>
    <p className="muted" aria-live="polite">{found.length} {found.length === 1 ? 'store' : 'stores'}</p>
    {found.length ? children(found) : <p>No store matches that search. Call customer care on <a className="textbtn inline" href="tel:+918448187200">84481 87200</a> to ask about your area.</p>}
  </>;
}
