import { useState } from 'react';
import AdminLayout from '../../components/AdminLayout';
import PageMeta from '../../seo/PageMeta';
import { getClients, updateClientStatus } from '../../store';
import { formatDate } from '../../utils/format';

export default function AdminClients() {
  const [clients, setClients] = useState(() => getClients());
  const pending = clients.filter((client) => client.ClientStatus === 'inactive');
  const active = clients.filter((client) => client.ClientStatus === 'active');

  function setStatus(clientId: number, status: 'active' | 'inactive') {
    updateClientStatus(clientId, status);
    setClients(getClients());
  }

  function renderTable(rows: typeof clients) {
    return (
      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-[720px] text-left">
          <thead className="bg-[#245D1E] text-white">
            <tr>
              <th className="px-3 py-2">Username</th>
              <th className="px-3 py-2">Full Name</th>
              <th className="px-3 py-2">Email</th>
              <th className="px-3 py-2">User Joined</th>
              <th className="px-3 py-2">Status</th>
              <th className="px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((client) => (
              <tr key={client.ClientId} className="border-b border-stone-200">
                <td className="px-3 py-3">{client.ClientUsername}</td>
                <td className="px-3 py-3">{client.ClientFullName}</td>
                <td className="px-3 py-3">{client.ClientEmail}</td>
                <td className="px-3 py-3">{formatDate(client.date_added)}</td>
                <td className="px-3 py-3">{client.ClientStatus}</td>
                <td className="px-3 py-3">
                  <button type="button" className="mr-2 rounded bg-sky-600 px-3 py-1 text-white" onClick={() => setStatus(client.ClientId, 'active')}>
                    Activate
                  </button>
                  <button type="button" className="rounded bg-red-600 px-3 py-1 text-white" onClick={() => setStatus(client.ClientId, 'inactive')}>
                    Deactivate
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <AdminLayout>
      <PageMeta
        title="Customers"
        description="Activate or deactivate JS Merch customer accounts and review pending registrations."
        path="/admin/clients"
        robots="noindex,nofollow"
      />
      <h1 className="mb-6 text-3xl font-bold text-[#245D1E]">Customers</h1>
      <section className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-stone-800">Pending / inactive clients</h2>
        {renderTable(pending)}
      </section>
      <section className="mb-8">
        <h2 className="mb-3 text-xl font-semibold text-stone-800">Active clients</h2>
        {renderTable(active)}
      </section>
    </AdminLayout>
  );
}
