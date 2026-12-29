export const slugify = text => text.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const productHref = p => '/product/' + slugify(p.name) + '-' + p.id;
export const categoryHref = name => '/category/' + slugify(name);
export const money = n => '₹' + n.toLocaleString('en-IN');
export const percentOff = p => p.mrp > p.price ? Math.round((p.mrp - p.price) / p.mrp * 100) : 0;
export const isMainPack = p => p.parent === null || p.parent === undefined;

// "500 g" → "₹5.20 / 100 g", so shoppers can compare pack sizes.
export function unitPrice({ size, price }) {
  const match = /^(?:pack of )?([\d.]+)\s*(kg|g|ml|l|m|pieces?|bags|wipes|strips)?\b/i.exec(size);
  if (!match) return null;
  const amount = Number(match[1]);
  const unit = (match[2] || 'pieces').toLowerCase();
  const [base, per, label] = { kg: [1000, 100, '100 g'], g: [1, 100, '100 g'], l: [1000, 100, '100 ml'], ml: [1, 100, '100 ml'], m: [1, 1, 'metre'], bags: [1, 1, 'bag'], wipes: [1, 1, 'wipe'], strips: [1, 1, 'strip'] }[unit] || [1, 1, 'piece'];
  if (!amount || amount * base === per) return null;
  const value = price / (amount * base) * per;
  return '₹' + (Number.isInteger(value) ? value : value.toFixed(value < 100 ? 2 : 0)) + ' / ' + label;
}

export function packsOf(product, products) {
  const root = product.parent ?? product.id;
  return products.filter(p => p.id === root || p.parent === root).sort((a, b) => a.price - b.price);
}

export function listCategories(products) {
  return [...new Map(products.filter(isMainPack).map(p => [p.category, p])).values()];
}

// Every word must match the start of a word in the name, aisle, type or the Hindi keywords.
export function searchProducts(products, query) {
  const terms = query.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  if (!terms.length) return [];
  return products.filter(isMainPack).map(product => {
    const name = product.name.toLowerCase();
    const words = [name, product.category, product.type, product.keywords].filter(Boolean).join(' ').toLowerCase().split(/[^\p{L}\p{N}]+/u);
    if (!terms.every(t => words.some(w => w.startsWith(t)))) return null;
    return { product, rank: name.startsWith(terms[0]) ? 0 : terms.every(t => name.includes(t)) ? 1 : 2 };
  }).filter(Boolean).sort((a, b) => a.rank - b.rank).map(r => r.product);
}

export const phoneLabel = phone => phone.replace(/(\d{5})/, '$1 ');

// Every word can match any part of a store's name, address, landmark or PIN code.
export function searchStores(stores, query) {
  const terms = query.toLowerCase().split(/[\s,]+/).filter(Boolean);
  return stores.filter(s => { const text = [s.name, s.address, s.landmark].join(' ').toLowerCase(); return terms.every(t => text.includes(t)); });
}
