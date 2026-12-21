import { useState } from 'react';
import { Navigate } from 'react-router';
import AdminLayout from '../../components/AdminLayout';
import Modal from '../../components/Modal';
import PageMeta from '../../seo/PageMeta';
import { addSystemUser, getAdminAuth, usernameAdminExists } from '../../store';
import type { SystemUser } from '../../types';

export default function AdminAccess() {
  const admin = getAdminAuth().admin;
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [position, setPosition] = useState('');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [created, setCreated] = useState<SystemUser | null>(null);

  if (admin?.UserPosition === 'manager') {
    return <Navigate to="/admin/dashboard" replace />;
  }

  function openConfirm() {
    if (!name.trim() || !username.trim() || !email.trim() || !position) {
      alert('Please fill out all the fields!');
      return;
    }
    setConfirmOpen(true);
  }

  function confirmGrant() {
    if (usernameAdminExists(username.trim())) {
      alert('Admin already exist');
      setConfirmOpen(false);
      return;
    }
    const user = addSystemUser({
      UserFullName: name.trim(),
      Username: username.trim(),
      UserEmail: email.trim(),
      UserPosition: position as SystemUser['UserPosition'],
      Activity: 'active',
    });
    setCreated(user);
    setConfirmOpen(false);
    setName('');
    setUsername('');
    setEmail('');
    setPosition('');
    alert('New Admin added!');
  }

  return (
    <AdminLayout>
      <PageMeta
        title="Add New Admin"
        description="Grant JS Merch admin access to a manager, supervisor, or co-founder."
        path="/admin/give-access"
        robots="noindex,nofollow"
      />
      <div className="mx-auto max-w-md rounded-xl bg-white p-6 shadow">
        <h1 className="mb-4 text-center font-semibold text-[#245D1E]">ADD NEW ADMIN</h1>
        <div className="space-y-3">
          <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Full Name" className="w-full rounded border px-3 py-2" />
          <input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Username" className="w-full rounded border px-3 py-2" />
          <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className="w-full rounded border px-3 py-2" />
          <label className="block text-sm">
            Position
            <select value={position} onChange={(event) => setPosition(event.target.value)} className="mt-1 w-full rounded border px-3 py-2">
              <option value="" disabled>
                Access Scope
              </option>
              <option value="manager">Manager</option>
              <option value="supervisor">Supervisor</option>
              <option value="co-founder">Co-founder</option>
            </select>
          </label>
          <button type="button" onClick={openConfirm} className="w-full rounded-md bg-[#245D1E] py-2 font-semibold text-white">
            Give Access
          </button>
        </div>
        {created ? (
          <div className="mt-4 rounded-md bg-stone-100 p-3 text-sm">
            <p className="font-semibold">Demo credentials for the new admin</p>
            <p>Username: {created.Username}</p>
            <p>Password: {created.UserPassword}</p>
          </div>
        ) : null}
      </div>

      <Modal
        open={confirmOpen}
        title="Confirm access"
        onClose={() => setConfirmOpen(false)}
        footer={
          <>
            <button type="button" className="rounded-md bg-stone-200 px-4 py-2" onClick={() => setConfirmOpen(false)}>
              No
            </button>
            <button type="button" className="rounded-md bg-amber-500 px-4 py-2 text-white" onClick={confirmGrant}>
              Yes
            </button>
          </>
        }
      >
        <p>Are you sure you want to give access to this person?</p>
      </Modal>
    </AdminLayout>
  );
}
