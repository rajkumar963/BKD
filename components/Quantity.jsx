import { useStore } from './StoreProvider';

export default function Quantity({ product, large = false }) {
  const { cart, adjust } = useStore();
  const quantity = cart[product.id] || 0;
  const label = product.name + ', ' + product.size;
  if (!quantity) return <button className={'add' + (large ? ' large' : '')} aria-label={'Add ' + label} onClick={() => adjust(product.id, 1)}>{large ? 'Add to basket' : 'ADD'}</button>;
  return <div className={'step' + (large ? ' large' : '')} role="group" aria-label={'Quantity of ' + label}>
    <button aria-label={'Remove one ' + label} onClick={() => adjust(product.id, -1)}>−</button>
    <b>{quantity}</b>
    <button aria-label={'Add one ' + label} disabled={quantity >= 99} onClick={() => adjust(product.id, 1)}>+</button>
  </div>;
}
