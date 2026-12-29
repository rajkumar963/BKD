import { getStorefront } from '../server/db.mjs';

// Server-only helper: every page renders with the live catalog.
export function withStorefront(resolve = () => ({})) {
  return async context => {
    let storefront;
    try {
      storefront = await getStorefront();
    } catch (error) {
      console.error('Catalog request failed:', error.name, error.code || '');
      context.res.statusCode = 503;
      return { props: { unavailable: true } };
    }
    const result = await resolve(context, storefront);
    if (result.notFound || result.redirect) return result;
    return { props: { ...storefront, ...result } };
  };
}
