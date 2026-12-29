import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

export default function Hero({ products, onShop, onProduct }) {
  const featured = products.reduce((best, p) =>
    !best || p.mrp - p.price > best.mrp - best.price ? p : best, null);
  const slides = [{
    key: 'market', label: 'The neighbourhood market', title: 'Big on freshness.', emphasis: 'Bigger on value.',
    copy: 'From farm-fresh picks to pantry staples, fill your basket with everyday favourites.',
    image: '/assets/market.webp', alt: 'A BKD tote filled with groceries', action: 'Shop essentials', open: () => onShop()
  }];
  if (products.some(p => p.price < p.mrp)) slides.push({
    key: 'offers', label: 'Grocery offers', title: 'Spend a little less.', emphasis: 'Stock up for more.',
    copy: 'Browse groceries priced below MRP and see how much you save on each pack.',
    image: '/media/pantry.webp', alt: 'Rice, lentils and spices arranged on a pantry counter', action: 'Explore offers', open: () => onShop(null, true)
  });
  if (featured) slides.push({
    key: 'feature', label: 'Product spotlight', title: featured.name, emphasis: '₹' + featured.price + ' / ' + featured.size,
    copy: featured.mrp > featured.price ? 'Save ₹' + (featured.mrp - featured.price) + ' against the listed MRP of ₹' + featured.mrp + '.' : 'Find this pick in our ' + featured.category.toLowerCase() + ' aisle.',
    image: featured.image, alt: featured.name, action: 'View product', open: () => onProduct(featured)
  });

  const length = slides.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const touch = useRef(null);
  const active = index % length;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPlaying(!preference.matches);
    update();
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (!playing || hovered || length < 2) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % length);
    }, 8000);
    return () => clearInterval(timer);
  }, [playing, hovered, length]);
  function select(next) {
    setPlaying(false);
    setIndex((next + length) % length);
  }

  return <>
    <section className={'hero carousel theme-' + slides[active].key} aria-label="Store highlights" aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={event => { if (event.target.matches(':focus-visible')) setPlaying(false); }}
      onKeyDown={event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          const next = (active + (event.key === 'ArrowRight' ? 1 : -1) + length) % length;
          select(next);
          event.currentTarget.querySelectorAll('.slide-dot')[next]?.focus();
        }
      }}
      onTouchStart={event => {touch.current = event.touches.length === 1 ? [event.touches[0].clientX,event.touches[0].clientY] : null;}}
      onTouchCancel={() => {touch.current = null;}}
      onTouchEnd={event => {
        if (!touch.current) return;
        const dx = event.changedTouches[0].clientX - touch.current[0];
        const dy = event.changedTouches[0].clientY - touch.current[1];
        touch.current = null;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)*1.5) select(active + (dx < 0 ? 1 : -1));
      }}>
      <div className="hero-slides" aria-live={playing ? 'off' : 'polite'}>
        {slides.map((slide, i) => <div key={slide.key} className={'hero-slide slide-' + slide.key}
          aria-hidden={active !== i} role="group" aria-roledescription="slide" aria-label={(i+1)+' of '+length}>
          <img className="heroimg" src={slide.image} alt={slide.alt}/>
          <div className="heroCopy">
            <div className="label"><span/>{slide.label.toUpperCase()}</div>
            <h1>{slide.title}<br/><em>{slide.emphasis}</em></h1>
            <p>{slide.copy}</p>
            <button className="primary" onClick={slide.open} tabIndex={active === i ? 0 : -1}>{slide.action} <Icon name="arrow"/></button>
          </div>
        </div>)}
      </div>
      {length > 1 && <div className="carousel-controls">
        <button aria-label="Previous slide" onClick={() => select(active-1)}>‹</button>
        {slides.map((slide,i) => <button key={slide.key} className="slide-dot" aria-label={'Slide '+(i+1)} title={slide.label}
          aria-current={active===i ? 'true' : undefined} onClick={() => select(i)}><span/></button>)}
        <button aria-label="Next slide" onClick={() => select(active+1)}>›</button>
        <button className="rotation" aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying(!playing)}>{playing ? 'Ⅱ' : '▶'}</button>
      </div>}
    </section>
    <div className="benefits">{[['leaf','Fresh picks daily'],['tag','Everyday value'],['store','Local Delhi stores'],['bag','One-stop grocery shop']].map(([icon,label]) => <span key={icon}><Icon name={icon}/> {label}</span>)}</div>
  </>;
}
