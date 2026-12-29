import { Breadcrumbs, Seo } from '../components/Layout';
import { useStore } from '../components/StoreProvider';
import { ZONES, MAX_KM } from '../lib/delivery.mjs';
import { money } from '../lib/format';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront();
export default function Delivery() {
  const { setPanel, quote, store } = useStore();
  return <><Seo title="Delivery charges | Baniya Ki Dukan" description="Distance-based delivery charges and free delivery limits at Baniya Ki Dukan, Delhi."/><Breadcrumbs trail={[['Delivery charges']]}/>
    <article className="reading"><h1>Delivery charges</h1><p className="intro">The nearer you are to a BKD store, the less you pay.</p>
      <table className="zones"><thead><tr><th scope="col">Distance from store</th><th scope="col">Charge</th><th scope="col">Free on orders of</th></tr></thead>
        <tbody>{ZONES.map((z, i) => <tr key={z.upTo}><td>{i ? ZONES[i - 1].upTo + '–' + z.upTo : 'Up to ' + z.upTo} km</td><td>{money(z.fee)}</td><td>{money(z.freeAbove)} or more</td></tr>)}
          <tr><td>Over {MAX_KM} km</td><td colSpan={2}>Store pickup only</td></tr></tbody></table>
      {quote.status === 'ok' && <p className="basket-savings">You are about {quote.km} km from {store.name}. Your charge is {money(quote.baseFee)}, or free on orders of {money(quote.freeAbove)} or more.</p>}
      <button className="primary" onClick={() => setPanel('address')}>{quote.status === 'unknown' ? 'Check my address' : 'Change my address'}</button>
      <section><h2>How we measure distance</h2><p>We estimate the road distance from the store to the centre of your PIN code, or to your exact spot if you share your location. The store confirms the final bill when you call.</p><p className="note">PIN code positions are based on data from <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>.</p></section></article></>;
}
