export const SITE_URL = 'https://js-merch-v2.vercel.app';
export const SITE_NAME = 'JS Merch';
export const DEFAULT_TITLE = 'JS Merch — Developer Apparel & Gear Store';
export const DEFAULT_DESCRIPTION =
  'Shop JS Merch for developer apparel and gear. Browse polo shirts, add items to your cart, and check out with GCASH or cash on delivery.';
export const THEME_COLOR = '#245D1E';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/apple-touch-icon.png`;

export function absoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${normalized === '/' ? '/' : normalized}`;
}

export function pageTitle(title: string): string {
  if (title === DEFAULT_TITLE || title.endsWith(` | ${SITE_NAME}`) || title.endsWith(` — ${SITE_NAME}`)) {
    return title;
  }
  return `${title} | ${SITE_NAME}`;
}
