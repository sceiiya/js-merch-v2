import { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import PageMeta from '../../seo/PageMeta';
import { getSystemUsers, updateSystemUserActivity } from '../../store';
import { formatDate } from '../../utils/format';

export default function AdminColleague() {
  const [colleagues, setColleagues] = useState(() => getSystemUsers());

  function setActivity(userId: number, activity: 'active' | 'inactive') {
    updateSystemUserActivity(userId, activity);
    setColleagues(getSystemUsers());
  }

  return (
    <AdminLayout>
      <PageMeta
        title="Colleagues"
        description="Manage JS Merch admin colleagues, access status, and staff accounts."
        path="/admin/colleague"
        robots="noindex,nofollow"
      />
      <h1 className="mb-4 text-3xl font-bold text-[#245D1E]">My Colleagues</h1>
      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-[720px] text-left">
          <thead className="bg-[#245D1E] text-white">
            <tr>
              <th className="px-3 py-2">Username</th>
              <th className="px-3 py-2">Full Name</th>
              <th className="px-3 py-2">Email</th>
              <th className="px-3 py-2">Access Granted</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {colleagues.map((user) => (
              <tr key={user.UserId} className="border-b border-stone-200">
                <td className="px-3 py-3">{user.Username}</td>
                <td className="px-3 py-3">{user.UserFullName}</td>
                <td className="px-3 py-3">{user.UserEmail}</td>
                <td className="px-3 py-3">{formatDate(user.DateGranted)}</td>
                <td className="px-3 py-3">{user.Activity}</td>
                <td className="px-3 py-3">
                  <button type="button" className="mr-2 rounded bg-sky-600 px-3 py-1 text-white" onClick={() => setActivity(user.UserId, 'active')}>
                    Activate
                  </button>
                  <button type="button" className="rounded bg-red-600 px-3 py-1 text-white" onClick={() => setActivity(user.UserId, 'inactive')}>
                    Deactivate
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
