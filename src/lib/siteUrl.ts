/**
 * Single source of truth for absolute URLs used in SEO tags
 * (canonical, og:url, JSON-LD) and in the sitemap.
 */
export const SITE_URL = 'https://ri.lotmetrik.my.id';

/** Builds an absolute URL from a root-relative path (e.g. `/edukasi`). */
export const absUrl = (path = '/') =>
  `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export const OG_IMAGE = absUrl('/og-home.png');
