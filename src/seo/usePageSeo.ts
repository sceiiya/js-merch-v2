import { useEffect } from 'react';
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, DEFAULT_TITLE, absoluteUrl, pageTitle } from './site';

export interface PageSeoOptions {
  title?: string;
  description?: string;
  path: string;
  type?: string;
  image?: string;
  robots?: string;
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let element = document.head.querySelector('link[rel="canonical"]');
  if (!element) {
    element = document.createElement('link');
    element.setAttribute('rel', 'canonical');
    document.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

export function applyPageSeo({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path,
  type = 'website',
  image = DEFAULT_OG_IMAGE,
  robots = 'index,follow',
}: PageSeoOptions): void {
  const resolvedTitle = pageTitle(title);
  const canonical = absoluteUrl(path);

  document.title = resolvedTitle;
  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', robots);
  upsertCanonical(canonical);

  upsertMeta('property', 'og:title', resolvedTitle);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:image', image);
  upsertMeta('property', 'og:site_name', 'JS Merch');

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', resolvedTitle);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', image);
}

export function usePageSeo(options: PageSeoOptions): void {
  const { title, description, path, type, image, robots } = options;

  useEffect(() => {
    applyPageSeo({ title, description, path, type, image, robots });
  }, [title, description, path, type, image, robots]);
}
