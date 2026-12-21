import type { ReactNode } from 'react';
import { Link } from 'react-router';
import BrandLogo from './BrandLogo';
import SiteFooter from './SiteFooter';

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="bg-stone-900 px-4 py-3 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/login" aria-label="JS Merch home">
            <BrandLogo />
          </Link>
          <nav aria-label="Account" className="flex gap-4 text-sm">
            <Link to="/login" className="hover:text-[#81d179]">
              Login
            </Link>
            <Link to="/register" className="hover:text-[#81d179]">
              Register
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-10">{children}</main>
      <SiteFooter />
    </div>
  );
}
