import AdminLayout from '../../components/AdminLayout';
import PageMeta from '../../seo/PageMeta';
import {
  downloadCSV,
  exportClientsCSV,
  exportOrdersCSV,
  exportProductsCSV,
  getActiveProducts,
  getClients,
  getOrders,
  resetDemoData,
} from '../../store';

export default function AdminDashboard() {
  const products = getActiveProducts();
  const orders = getOrders();
  const clients = getClients();

  function handleReset() {
    if (!confirm('Reset all demo data back to the original seed?')) return;
    resetDemoData();
    alert('Demo data has been reset.');
    window.location.reload();
  }

  return (
    <AdminLayout>
      <PageMeta
        title="Admin Dashboard"
        description="JS Merch admin dashboard with product, sales, and customer reports plus demo data reset."
        path="/admin/dashboard"
        robots="noindex,nofollow"
      />
      <h1 className="mb-6 text-3xl font-bold text-[#245D1E]">Admin Dashboard</h1>
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-stone-500">Active products</p>
          <p className="text-3xl font-bold text-[#245D1E]">{products.length}</p>
        </div>
        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-stone-500">Orders</p>
          <p className="text-3xl font-bold text-[#245D1E]">{orders.length}</p>
        </div>
        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-stone-500">Customers</p>
          <p className="text-3xl font-bold text-[#245D1E]">{clients.length}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          className="rounded-md bg-[#245D1E] px-4 py-2 text-white"
          onClick={() => {
            downloadCSV(exportProductsCSV(), 'products.csv');
            alert('Product report downloaded.');
          }}
        >
          Report Product CSV
        </button>
        <button
          type="button"
          className="rounded-md bg-[#245D1E] px-4 py-2 text-white"
          onClick={() => {
            downloadCSV(exportOrdersCSV(), 'sales.csv');
            alert('Sales report downloaded.');
          }}
        >
          Report Sales CSV
        </button>
        <button
          type="button"
          className="rounded-md bg-[#245D1E] px-4 py-2 text-white"
          onClick={() => {
            downloadCSV(exportClientsCSV(), 'userslist.csv');
            alert('User list report downloaded.');
          }}
        >
          Report UserList CSV
        </button>
        <button type="button" className="rounded-md bg-white px-4 py-2 text-[#245D1E] shadow" onClick={handleReset}>
          Reset Demo Data
        </button>
      </div>
    </AdminLayout>
  );
}
