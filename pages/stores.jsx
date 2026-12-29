import Icon from '../components/Icon';
import StoreFinder from '../components/StoreFinder';
import { directory } from '../components/Header';
import { Breadcrumbs, Seo } from '../components/Layout';
import { useStore } from '../components/StoreProvider';
import { phoneLabel } from '../lib/format';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront();
const mapHref = s => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Baniya Ki Dukan ' + s.name + ', ' + s.address);

export default function Stores() {
  const { stores, store, setStoreId, loaded } = useStore();
  return <><Seo title="Our stores in Delhi | Baniya Ki Dukan" description={'Addresses, timings, phone numbers and directions for all ' + stores.length + ' Baniya Ki Dukan grocery stores in Delhi.'}/><Breadcrumbs trail={[['Our stores']]}/>
    <h1 className="page-title">{stores.length} stores across Delhi</h1><p className="page-intro">Choose the store you want to order from. You can change it at any time.</p>
    <StoreFinder stores={stores}>{found => <div className="store-grid">{found.map(s => {
      const chosen = loaded && s.id === store?.id;
      return <section key={s.id} className={'store-card' + (chosen ? ' chosen' : '')}>
        <h2>{s.name}</h2>
        <address>{s.address}</address>
        {s.landmark && <p><b>Landmark:</b> {s.landmark}</p>}
        {s.hours && <p><b>Open:</b> {s.hours}</p>}
        <div className="store-links"><a href={'tel:+91' + s.phone}><Icon name="phone"/> {phoneLabel(s.phone)}</a>
          <a href={mapHref(s)} target="_blank" rel="noreferrer" aria-label={'Find ' + s.name + ' on Google Maps'}><Icon name="pin"/> Google Maps</a></div>
        <button className="add" disabled={chosen} aria-label={(chosen ? 'Your store: ' : 'Shop from ') + s.name} onClick={() => setStoreId(s.id)}>{chosen ? '✓ Your store' : 'Shop from here'}</button>
      </section>; })}</div>}</StoreFinder>
    <p><a className="textbtn" href={directory}>View the official store directory ↗</a></p></>;
}
