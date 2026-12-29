import { Questions } from '../components/Shop';
import { Breadcrumbs, Seo } from '../components/Layout';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront();
export default function Help() {
  return <><Seo title="Shopping questions | Baniya Ki Dukan" description="How ordering, delivery, payment and saved items work at Baniya Ki Dukan."/><Breadcrumbs trail={[['Help']]}/><h1 className="page-title">Shopping questions</h1>
    <div className="help-section help-page"><div><h2>Talk to us</h2><p>Customer care is open 10 am–7 pm.</p><p><a className="primary" href="tel:+918448187200">Call 84481 87200</a></p><p><a className="textbtn" href="mailto:Info@baniyaindia.com">Info@baniyaindia.com</a></p></div><div><Questions/></div></div></>;
}
