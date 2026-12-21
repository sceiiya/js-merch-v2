import type { ReactNode } from 'react';
import ClientHeader from './ClientHeader';
import SiteFooter from './SiteFooter';

export default function StorefrontShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <ClientHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
