import { Breadcrumbs, Seo } from '../components/Layout';
import { withStorefront } from '../lib/storefront';

export const getServerSideProps = withStorefront();
export default function Privacy() {
  return <><Seo title="Privacy | Baniya Ki Dukan" description="What this website stores and why."/><Breadcrumbs trail={[['Privacy']]}/><article className="reading"><h1>Privacy</h1><p className="intro">What this website stores, and why.</p>
    <section><h2>In your browser</h2><p>Your basket, saved items, delivery address, chosen store and order references are kept in this browser so they are there when you return. Clearing your browser’s site data removes them.</p></section>
    <section><h2>When you send an order request</h2><p>If you choose to share your location, it stays in this browser and is sent with a delivery request only to work out the distance. We do not save it with your order. We store the name, mobile number, delivery address, note and items you enter, so the store can identify and fulfil your order. The order page has a private link and does not show your phone number or address. Anyone with that link can see your name and items, so share it with care.</p></section>
    <section><h2>Payments</h2><p>This website does not take payments or ask for card, bank or UPI details.</p></section>
    <section><h2>Questions or removal</h2><p>Write to <a href="mailto:Info@baniyaindia.com">Info@baniyaindia.com</a> with your order reference to ask about your details or request their removal.</p></section></article></>;
}
