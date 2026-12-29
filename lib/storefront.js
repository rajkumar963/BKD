// Server-only helpers: every page renders with the live catalog from the Express API.
export function apiOrigin() {
  const host = process.env.HOST || '127.0.0.1';
  return 'http://' + (host === '0.0.0.0' ? '127.0.0.1' : host) + ':' + (process.env.PORT || 3000);
}

export function withStorefront(resolve = () => ({})) {
  return async context => {
    let storefront;
    try {
      const response = await fetch(apiOrigin() + '/api/storefront', { signal: AbortSignal.timeout(7000) });
      if (!response.ok) throw new Error('Catalog unavailable');
      storefront = await response.json();
    } catch {
      context.res.statusCode = 503;
      return { props: { unavailable: true } };
    }
    const result = await resolve(context, storefront);
    if (result.notFound || result.redirect) return result;
    return { props: { ...storefront, ...result } };
  };
}
