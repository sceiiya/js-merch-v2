import { useState, type FormEvent } from 'react';
import AdminLayout from '../../components/AdminLayout';
import PageMeta from '../../seo/PageMeta';
import Modal from '../../components/Modal';
import { addProduct, archiveProduct, getActiveProducts, getAdminAuth, getProductById, updateProduct } from '../../store';
import type { Product } from '../../types';
import { formatPeso, productImageSrc, readFileAsDataUrl } from '../../utils/format';

const emptyForm = {
  code: '',
  name: '',
  price: '',
  qty: '',
  description: '',
};

export default function AdminListing() {
  const [products, setProducts] = useState(() => getActiveProducts());
  const [addOpen, setAddOpen] = useState(false);
  const [modifyOpen, setModifyOpen] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [editing, setEditing] = useState<Product | null>(null);
  const admin = getAdminAuth().admin;

  function refresh() {
    setProducts(getActiveProducts());
  }

  function openAdd() {
    setForm(emptyForm);
    setImageFile(null);
    setAddOpen(true);
  }

  async function handleAdd(event: FormEvent) {
    event.preventDefault();
    if (!form.code || !form.name || !form.price || !form.qty || !form.description) {
      alert('Please fill out all fields');
      return;
    }
    let photo = 'sampleshirt.svg';
    if (imageFile) {
      photo = await readFileAsDataUrl(imageFile);
    } else {
      alert('No image found, you may add image later');
    }
    addProduct({
      ProductCode: form.code,
      ProductName: form.name,
      ProductDescription: form.description,
      ProductPrice: Number(form.price),
      ProductQuantity: Number(form.qty),
      ProductPhoto: photo,
    });
    setAddOpen(false);
    refresh();
    alert('Product Listed!');
  }

  function openModify(productId: number) {
    const product = getProductById(productId);
    if (!product) return;
    setEditing(product);
    setForm({
      code: product.ProductCode,
      name: product.ProductName,
      price: String(product.ProductPrice),
      qty: String(product.ProductQuantity),
      description: product.ProductDescription,
    });
    setImageFile(null);
    setModifyOpen(true);
  }

  async function handleModify() {
    if (!editing) return;
    if (!form.code || !form.name || !form.price || !form.qty || !form.description) {
      alert('Incomplete, please fill out all fields.');
      return;
    }
    const photo = imageFile ? await readFileAsDataUrl(imageFile) : editing.ProductPhoto;
    updateProduct(editing.ProductId, {
      ProductCode: form.code,
      ProductName: form.name,
      ProductPrice: Number(form.price),
      ProductQuantity: Number(form.qty),
      ProductDescription: form.description,
      ProductPhoto: photo,
    });
    setModifyOpen(false);
    refresh();
  }

  function handleArchive(productId: number) {
    if (admin?.UserPosition !== 'co-founder') {
      alert(admin?.UserPosition === 'supervisor' ? 'only co-founders can archive products' : 'forbidden access');
      return;
    }
    if (!confirm('Archive this product?')) return;
    archiveProduct(productId);
    refresh();
  }

  return (
    <AdminLayout>
      <PageMeta
        title="Product Listing"
        description="Manage the JS Merch catalog: list, modify, and archive developer apparel and gear."
        path="/admin/listing"
        robots="noindex,nofollow"
      />
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-[#245D1E]">Product Listing</h1>
        <button type="button" onClick={openAdd} className="rounded-md bg-[#245D1E] px-4 py-2 text-white">
          List Product
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-[720px] text-left">
          <thead className="bg-[#245D1E] text-white">
            <tr>
              <th className="px-3 py-2">Product Code</th>
              <th className="px-3 py-2">Product Image</th>
              <th className="px-3 py-2">Product Name</th>
              <th className="px-3 py-2">Price</th>
              <th className="px-3 py-2">Quantity</th>
              <th className="px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.ProductId} className="border-b border-stone-200">
                <td className="px-3 py-3">{product.ProductCode}</td>
                <td className="px-3 py-3">
                  <img src={productImageSrc(product.ProductPhoto)} alt={product.ProductName} className="h-20 w-20 object-cover" />
                </td>
                <td className="px-3 py-3">
                  {product.ProductName}
                  <p className="text-xs text-stone-500">{product.ProductDescription}</p>
                </td>
                <td className="px-3 py-3">{formatPeso(product.ProductPrice)}</td>
                <td className="px-3 py-3">{product.ProductQuantity}</td>
                <td className="px-3 py-3">
                  <button type="button" className="mr-2 rounded bg-sky-600 px-3 py-1 text-white" onClick={() => openModify(product.ProductId)}>
                    Modify
                  </button>
                  <button type="button" className="rounded bg-red-600 px-3 py-1 text-white" onClick={() => handleArchive(product.ProductId)}>
                    Archive
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={addOpen} title="List Product" onClose={() => setAddOpen(false)}>
        <form className="space-y-3" onSubmit={handleAdd}>
          <label className="block text-sm">Product Code<input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <label className="block text-sm">Product Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <label className="block text-sm">Product Price<input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <label className="block text-sm">Product Quantity<input type="number" value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <label className="block text-sm">Product Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <label className="block text-sm">Product Image<input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <button type="submit" className="w-full rounded-md bg-amber-500 py-2 font-semibold text-white">Add Product</button>
        </form>
      </Modal>

      <Modal
        open={modifyOpen}
        title="Modify"
        onClose={() => setModifyOpen(false)}
        footer={
          <>
            <button type="button" className="rounded-md bg-[#245D1E] px-4 py-2 text-white" onClick={handleModify}>Modify</button>
            <button type="button" className="rounded-md bg-red-600 px-4 py-2 text-white" onClick={() => setModifyOpen(false)}>Close</button>
          </>
        }
      >
        <div className="space-y-3">
          <label className="block text-sm">Product Code<input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <label className="block text-sm">Product Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <label className="block text-sm">Product Price<input value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <label className="block text-sm">Product Quantity<input value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <label className="block text-sm">Product Description<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={4} className="mt-1 w-full rounded border px-3 py-2" /></label>
          <label className="block text-sm">Replace Image<input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] ?? null)} className="mt-1 w-full rounded border px-3 py-2" /></label>
        </div>
      </Modal>
    </AdminLayout>
  );
}
