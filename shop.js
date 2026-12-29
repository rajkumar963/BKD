const $ = (id) => document.getElementById(id);
const icons = {
  bag:'<path d="M4 7h16l-1 14H5L4 7Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',
  store:'<path d="M3 10l2-6h14l2 6M4 11v9h16v-9M3 10c0 4 5 4 6 0 1 4 5 4 6 0 1 4 6 4 6 0M9 20v-6h6v6"/>',
  pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5"/>',
  down:'<path d="m5 9 7 7 7-7"/>', arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
  tag:'<path d="m3 4 9-1 9 9-9 9-9-9V4Z"/><circle cx="8" cy="8" r="1"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  leaf:'<path d="M4 17C0 7 10 3 21 3c0 12-5 19-14 15M3 21 15 9"/>',
  phone:'<path d="m5 3 4 1 1 5-3 2a15 15 0 0 0 6 6l2-3 5 1 1 4c-1 6-11 0-15-5C2 9 1 5 5 3Z"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>'
};
document.querySelectorAll('[data-icon]').forEach(el => {
  el.outerHTML = '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+icons[el.dataset.icon]+'</svg>';
});
const catalog = [
  ['Fruits & Vegetables','Vine Tomatoes','500 g',26,32,'#eaf3dc'],
  ['Dairy & Bakery','Full Cream Milk','1 L',68,68,'#fff0d5'],
  ['Atta, Rice & Dal','Basmati Rice','1 kg',139,160,'#f4ead8'],
  ['Snacks & Munchies','Classic Potato Chips','100 g',45,50,'#ffeadb'],
  ['Beverages','Orange Juice','750 ml',99,120,'#fcf0cc'],
  ['Masala & Spices','Ground Turmeric','100 g',38,44,'#fae5dc'],
  ['Personal Care','Lavender Handwash','250 ml',85,99,'#eee7f6'],
  ['Home Care','Liquid Laundry Detergent','1 L',189,210,'#e1f0ef']
].map(([category,name,size,price,mrp,tint],id)=>({id,category,name,size,price,mrp,tint}));
const stores = [
  ['Budh Vihar','Main Kanjhawala Road, Krishan Vihar','8448187201'],
  ['Sultan Puri','Abhimanyu Complex, Friends Enclave','8448187202'],
  ['Nangloi','A-41/A, Rajendra Park, Main Rohtak Road','8448187203'],
  ['Moti Nagar','31, DLF Industrial Area, Metro Pillar 313','9311844277'],
  ['Rajouri Garden','C-33, Ground Floor, Block C','8448997630']
];
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem('bkd-'+key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem('bkd-'+key, JSON.stringify(value)); } catch { /* Keep the active session usable. */ }
}
const savedCart=read('basket',{});
const cart=catalog.map(({id}) => {
  const n=savedCart?.[id];
  return Number.isInteger(n) && n>0 && n<=99 ? n : 0;
});
let store=Number(read('store',0));
if (!stores[store]) store=0;
let category=null, offers=false, panelMode='';
const panel=$('panel');
panel.setAttribute('aria-labelledby','dialogTitle');
function updateStore(){ $('place').textContent=stores[store][0]+', Delhi'; }
updateStore();
$('aisles').innerHTML=catalog.map(p=>`<button class="aisle" data-category="${p.id}"><span class="tile" style="--tint:${p.tint}"><img src="public/assets/aisle-${p.id}.webp" alt=""></span>${p.category}</button>`).join('');
$('navlinks').innerHTML=catalog.slice(0,5).map(p=>`<button data-category="${p.id}">${p.category}</button>`).join('');
function quantity(p){
  if (!cart[p.id]) return `<button class="add" data-id="${p.id}" data-delta="1" aria-label="Add ${p.name}">Add +</button>`;
  return `<div class="step"><button data-id="${p.id}" data-delta="-1" aria-label="Remove one ${p.name}">−</button><b>${cart[p.id]}</b><button data-id="${p.id}" data-delta="1" aria-label="Add one ${p.name}" ${cart[p.id]>=99?'disabled':''}>+</button></div>`;
}
function render(){
  const query=$('search').value.trim().toLowerCase();
  document.body.classList.toggle('searching', Boolean(query));
  const products=catalog.filter(p=>(category===null||p.id===category)&&(!offers||p.price<p.mrp)&&[p.name,p.category].join(' ').toLowerCase().includes(query));
  $('shelfTitle').textContent=query?'Search results':offers?'Grocery offers':category===null?'Everyday essentials':catalog[category].category;
  $('reset').hidden=!query&&!offers&&category===null;
  $('count').textContent=cart.reduce((s,n)=>s+n,0);
  $('items').innerHTML=products.length?products.map(p=>`<article class="card">${p.price<p.mrp?`<span class="deal">SAVE ₹${p.mrp-p.price}</span>`:''}<img loading="lazy" src="public/assets/item-${p.id}.webp" alt="${p.name}"><h3>${p.name}</h3><small class="muted">${p.size}</small><div class="line"><span><b>₹${p.price}</b>${p.price<p.mrp?`<del>₹${p.mrp}</del>`:''}</span>${quantity(p)}</div></article>`).join(''):'<p>No groceries match your search. Try milk, rice or snacks.</p>';
}
function selectShelf(id=null, discounts=false){
  category=id; offers=discounts; $('search').value=''; render();
  $('products').scrollIntoView();
}
function showPanel(mode){
  panelMode=mode;
  $('dialogTitle').textContent=mode==='basket'?'My basket':'Choose your store';
  if(mode==='store'){
    $('dialogBody').innerHTML=stores.map(([name,address],i)=>`<button class="row storebtn" data-store="${i}"><div><b>${name}</b><small>${address}</small></div>${store===i?'✓':'→'}</button>`).join('')+'<p><a class="textbtn" href="https://www.baniyaindia.com/our-stores.php">View complete store directory →</a></p>';
  } else {
    const selected=catalog.filter(p=>cart[p.id]);
    const total=selected.reduce((s,p)=>s+p.price*cart[p.id],0);
    $('dialogBody').innerHTML=selected.length?selected.map(p=>`<div class="row"><img src="public/assets/item-${p.id}.webp" alt=""><div><b>${p.name}</b><small>${p.size} · ₹${p.price}</small></div>${quantity(p)}</div>`).join('')+`<div class="row"><b>Estimated total</b><b>₹${total}</b></div><p>Contact the ${stores[store][0]} store to confirm availability, prices and delivery.</p><a class="primary" href="tel:+91${stores[store][2]}">Call your store</a>`:'<div class="empty"><h3>Your basket is empty</h3><p>Add a few essentials to start your shopping list.</p><button class="primary" id="emptyShop">Explore groceries →</button></div>';
  }
  if(!panel.open) panel.showModal();
}
document.addEventListener('click',event=>{
  const btn=event.target.closest('button');
  if(!btn)return;
  if(btn.hasAttribute('data-category'))selectShelf(Number(btn.dataset.category));
  else if(btn.hasAttribute('data-delta')){
    const {id,delta}=btn.dataset;
    cart[id]=Math.min(99,Math.max(0,cart[id]+Number(delta)));
    save('basket',cart); render();
    $('status').textContent=catalog[id].name+' quantity '+cart[id];
    const container=panel.open?panel:$('items');
    if(panel.open)showPanel(panelMode);
    const target=container.querySelector(`[data-id="${id}"][data-delta="${delta}"]:not(:disabled)`)||container.querySelector(`[data-id="${id}"]:not(:disabled)`)||container.querySelector('button');
    target?.focus({preventScroll:true});
  } else if(btn.hasAttribute('data-store')){
    store=Number(btn.dataset.store);save('store',store);updateStore();panel.close();
  } else if(btn.id==='location')showPanel('store');
  else if(btn.id==='basket')showPanel('basket');
  else if(btn.classList.contains('close'))panel.close();
  else if(btn.id==='offerBtn')selectShelf(null,true);
  else if(['browse','reset','emptyShop'].includes(btn.id)){if(panel.open)panel.close();selectShelf();}
});
$('shop').addEventListener('click',()=>selectShelf());
$('search').addEventListener('input',()=>{category=null;offers=false;render();});
panel.addEventListener('click',e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close();});
render();
