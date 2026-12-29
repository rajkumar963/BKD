import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import Icon from './Icon';
import { useStore } from './StoreProvider';
import { money, productHref, searchProducts } from '../lib/format';

export default function SearchBox() {
  const router = useRouter();
  const { products } = useStore();
  const routeQuery = router.pathname === '/search' && typeof router.query.q === 'string' ? router.query.q : '';
  const [text, setText] = useState(routeQuery);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const box = useRef(null);
  useEffect(() => { setText(routeQuery); setOpen(false); setActive(-1); }, [routeQuery, router.asPath]);

  const matches = searchProducts(products, text).slice(0, 6);
  const show = open && matches.length > 0;
  function go(href) { setOpen(false); setActive(-1); router.push(href); }
  function onKeyDown(event) {
    if (event.key === 'Escape') { setOpen(false); setActive(-1); }
    if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && matches.length) {
      event.preventDefault();
      setOpen(true);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive(i => i < 0 ? (step > 0 ? 0 : matches.length - 1) : (i + step + matches.length) % matches.length);
    }
  }
  return <form className="search" role="search" action="/search" ref={box}
    onSubmit={event => {
      event.preventDefault();
      if (show && matches[active]) go(productHref(matches[active]));
      else if (text.trim()) go('/search?q=' + encodeURIComponent(text.trim()));
    }}
    onBlur={event => { if (!box.current.contains(event.relatedTarget)) setOpen(false); }}>
    <Icon name="search"/>
    <input type="search" name="q" autoComplete="off" role="combobox" aria-label="Search groceries" aria-expanded={show} aria-controls="suggestions"
      aria-autocomplete="list" aria-activedescendant={show && active >= 0 ? 'suggestion-' + active : undefined}
      placeholder="Search milk, atta, aloo and more" value={text} onKeyDown={onKeyDown}
      onFocus={() => setOpen(true)} onChange={event => { setText(event.target.value); setOpen(true); setActive(-1); }}/>
    <ul id="suggestions" role="listbox" aria-label="Product suggestions" className="suggestions" hidden={!show}>
      {matches.map((p, i) => <li key={p.id} id={'suggestion-' + i} role="option" aria-selected={i === active}
        onMouseDown={event => event.preventDefault()} onClick={() => go(productHref(p))}>
        <img src={p.image} alt=""/><span><b>{p.name}</b><small>{p.size} · {p.category}</small></span><b>{money(p.price)}</b>
      </li>)}
    </ul>
  </form>;
}
