import AdminLayout from '../../components/AdminLayout';
import PageMeta from '../../seo/PageMeta';
import { getOrders } from '../../store';
import { formatDate, formatPeso } from '../../utils/format';

export default function AdminOrders() {
  const orders = getOrders();

  return (
    <AdminLayout>
      <PageMeta
        title="Sales Orders"
        description="Review JS Merch sales orders, payment methods, quantities, and purchase dates."
        path="/admin/orders"
        robots="noindex,nofollow"
      />
      <h1 className="mb-4 text-3xl font-bold text-[#245D1E]">List of Sales</h1>
      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-[800px] text-left">
          <thead className="bg-[#245D1E] text-white">
            <tr>
              <th className="px-3 py-2">Order ID</th>
              <th className="px-3 py-2">Product Code</th>
              <th className="px-3 py-2">Product Name</th>
              <th className="px-3 py-2">Total Order</th>
              <th className="px-3 py-2">Order Qty</th>
              <th className="px-3 py-2">Payment Method</th>
              <th className="px-3 py-2">Date Purchased</th>
              <th className="px-3 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.OrderId} className="border-b border-stone-200">
                <td className="px-3 py-3">{order.OrderId}</td>
                <td className="px-3 py-3">{order.ProductCode}</td>
                <td className="px-3 py-3">{order.ProductName}</td>
                <td className="px-3 py-3">{formatPeso(order.ProductPrice)}</td>
                <td className="px-3 py-3">{order.ProductQuantity}</td>
                <td className="px-3 py-3">{order.PaymentMethod || '—'}</td>
                <td className="px-3 py-3">{formatDate(order.DateOrdered)}</td>
                <td className="px-3 py-3">{order.OrderStatus || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
}
