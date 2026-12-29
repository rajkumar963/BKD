import Head from 'next/head';
import '../styles/globals.css';
import '../styles/site.css';
import StoreProvider from '../components/StoreProvider';
import Layout, { Seo } from '../components/Layout';

export default function App({ Component, pageProps }) {
  return <StoreProvider products={pageProps.products} stores={pageProps.stores}>
    <Head><meta name="viewport" content="width=device-width, initial-scale=1"/><link rel="icon" href="/assets/logo.jpg"/></Head>
    <Layout>
      {pageProps.unavailable ? <div className="message"><Seo title="Our shelves are loading | Baniya Ki Dukan" noindex/>
        <h1>Our shelves are loading</h1><p>The catalog is temporarily unavailable. Please try again in a moment.</p><a className="primary" href="">Try again</a></div>
        : <Component {...pageProps}/>}
    </Layout>
  </StoreProvider>;
}
