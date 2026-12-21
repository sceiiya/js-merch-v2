import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { getClientAuth, logoutClient, updateClientPassword, refreshClientAuth } from '../store';
import BrandLogo from './BrandLogo';
import Modal from './Modal';

export default function ClientHeader() {
  const navigate = useNavigate();
  const auth = getClientAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [passOpen, setPassOpen] = useState(false);
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [message, setMessage] = useState('');

  const passwordsMatch = newPass.length > 0 && newPass === confirmPass;

  function handleLogout() {
    logoutClient();
    navigate('/login');
  }

  function handleSavePassword() {
    if (!auth.client) return;
    if (!passwordsMatch) {
      setMessage('Passwords do not match');
      return;
    }
    updateClientPassword(auth.client.ClientId, newPass);
    refreshClientAuth();
    setPassOpen(false);
    setNewPass('');
    setConfirmPass('');
    setMessage('');
    alert('Password changed successfully!');
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-stone-900 text-white shadow-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" aria-label="JS Merch catalog">
            <BrandLogo />
          </Link>
          <button
            type="button"
            className="rounded border border-white/30 px-3 py-1 text-sm md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="storefront-nav"
          >
            Menu
          </button>
          <nav
            id="storefront-nav"
            aria-label="Storefront"
            className={`${menuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full flex-col gap-3 bg-stone-900 px-4 py-4 md:static md:flex md:flex-row md:items-center md:bg-transparent md:p-0`}
          >
            <Link to="/" className="hover:text-[#81d179]">Products</Link>
            <Link to="/cart" className="hover:text-[#81d179]">Cart</Link>
            <div className="relative">
              <button type="button" className="hover:text-[#81d179]" onClick={() => setProfileOpen((open) => !open)}>
                Profile
              </button>
              {profileOpen ? (
                <div className="mt-2 rounded-md bg-white py-2 text-stone-800 shadow-lg md:absolute md:right-0 md:mt-2 md:w-48">
                  <button
                    type="button"
                    className="block w-full px-4 py-2 text-left hover:bg-stone-100"
                    onClick={() => {
                      setPassOpen(true);
                      setProfileOpen(false);
                    }}
                  >
                    Change Password
                  </button>
                  <button type="button" className="block w-full px-4 py-2 text-left hover:bg-stone-100" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              ) : null}
            </div>
          </nav>
        </div>
      </header>

      <Modal
        open={passOpen}
        title="Change Password"
        onClose={() => setPassOpen(false)}
        footer={
          <>
            <button type="button" className="rounded-md bg-stone-200 px-4 py-2" onClick={() => setPassOpen(false)}>
              Close
            </button>
            <button type="button" className="rounded-md bg-[#245D1E] px-4 py-2 text-white" onClick={handleSavePassword}>
              Save changes
            </button>
          </>
        }
      >
        <div className="space-y-4">
          <label className="block text-sm">
            Current Password
            <input
              type="text"
              readOnly
              value={auth.client?.ClientPassword ?? ''}
              className="mt-1 w-full rounded-md border border-stone-300 bg-stone-100 px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            New Password
            <input
              type="text"
              value={newPass}
              onChange={(event) => setNewPass(event.target.value)}
              className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2"
            />
          </label>
          <label className="block text-sm">
            Confirm New Password
            <input
              type="text"
              value={confirmPass}
              onChange={(event) => setConfirmPass(event.target.value)}
              className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2"
            />
          </label>
          {newPass || confirmPass ? (
            <p className={passwordsMatch ? 'text-sm text-green-700' : 'text-sm text-red-600'}>
              {passwordsMatch ? 'Passwords match' : 'Passwords do not match'}
            </p>
          ) : null}
          {message ? <p className="text-sm text-red-600">{message}</p> : null}
        </div>
      </Modal>
    </>
  );
}
