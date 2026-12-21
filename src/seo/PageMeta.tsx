import { usePageSeo, type PageSeoOptions } from './usePageSeo';

export default function PageMeta(props: PageSeoOptions) {
  usePageSeo(props);
  return null;
}
