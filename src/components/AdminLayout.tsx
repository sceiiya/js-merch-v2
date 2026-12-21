import type { ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router';
import { getAdminAuth, logoutAdmin } from '../store';

const links = [
  { to: '/admin/dashboard', label: 'Dashboard' },
  { to: '/admin/listing', label: 'Products' },
  { to: '/admin/clients', label: 'Customers' },
  { to: '/admin/orders', label: 'Orders' },
  { to: '/admin/colleague', label: 'Colleague' },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const auth = getAdminAuth();
  const canAddAdmin = auth.admin?.UserPosition !== 'manager';

  function handleLogout() {
    logoutAdmin();
    navigate('/admin');
  }

  return (
    <div className="min-h-screen bg-[#81d179] md:flex">
      <aside className="w-full bg-[#1d4a18] p-4 text-white md:fixed md:inset-y-0 md:w-72">
        <p className="text-2xl font-bold">DJS Admin</p>
        <p className="mt-1 text-sm text-[#81d179]">{auth.admin?.UserFullName}</p>
        <p className="text-xs uppercase tracking-wide text-white/70">{auth.admin?.UserPosition}</p>
        <hr className="my-4 border-white/20" />
        <nav className="flex flex-col gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 ${isActive ? 'bg-[#81d179] text-[#245D1E]' : 'bg-[#245D1E] text-[#81d179] hover:bg-[#348d2a]'}`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {canAddAdmin ? (
            <NavLink
              to="/admin/give-access"
              className={({ isActive }) =>
                `rounded-md px-3 py-2 ${isActive ? 'bg-[#81d179] text-[#245D1E]' : 'bg-[#245D1E] text-[#81d179] hover:bg-[#348d2a]'}`
              }
            >
              Add New Admin
            </NavLink>
          ) : null}
        </nav>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-6 w-full rounded-md bg-white px-3 py-2 font-medium text-[#245D1E]"
        >
          Log out
        </button>
      </aside>
      <main className="flex-1 p-4 md:ml-72 md:p-8">{children}</main>
    </div>
  );
}
