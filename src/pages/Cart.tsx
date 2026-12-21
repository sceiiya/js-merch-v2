import { useState } from 'react';
import Modal from '../components/Modal';
import StorefrontShell from '../components/StorefrontShell';
import PageMeta from '../seo/PageMeta';
import { clearCart, createOrder, getCart, getClientAuth, removeFromCart, updateCartQuantity } from '../store';
import { formatPeso, productImageSrc } from '../utils/format';

const GCASH_NOTICE =
  'By choosing GCASH, you agree that upon pressing the purchase button, your GCASH account based on the number you entered will be charged for the due amount. If in case you have insufficient balance, your order will not be processed. For any concern regarding balance issues, please contact GCASH customer service.';
const COD_NOTICE =
  'By choosing Cash on delivery, you agree that upon pressing the purchase button, on the date of your delivery our rider will demand the exact amount from the order receiver based on the address you entered. If in case the rider did not receive sufficient payment, your parcel will be not be released by our rider.';

export default function Cart() {
  const auth = getClientAuth();
  const client = auth.client;
  const [items, setItems] = useState(() => (client ? getCart(client.ClientId) : []));
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [address, setAddress] = useState('');
  const [contact, setContact] = useState('');
  const [payment, setPayment] = useState('');
  const [notice, setNotice] = useState('');

  const total = items.reduce((sum, item) => sum + item.ProductPrice * item.quantity, 0);

  function refresh() {
    setItems(client ? getCart(client.ClientId) : []);
  }

  function handleQuantity(cartId: number, quantity: number, max: number) {
    const next = Math.max(1, Math.min(max, quantity || 1));
    updateCartQuantity(cartId, next);
    refresh();
  }

  function handleRemove(cartId: number) {
    removeFromCart(cartId);
    refresh();
    alert('Removed item from the cart!');
  }

  function handlePurchase() {
    if (!client) return;
    if (!address.trim() || !contact.trim() || !payment) {
      alert('Please fill out all fields!');
      return;
    }
    createOrder(client.ClientId, items, payment, address.trim(), contact.trim());
    clearCart(client.ClientId);
    setCheckoutOpen(false);
    setAddress('');
    setContact('');
    setPayment('');
    setNotice('');
    refresh();
    alert('Order Confirmed, Thank you!');
  }

  return (
    <StorefrontShell>
      <PageMeta
        title="Cart"
        description="Review your JS Merch cart, update quantities, and check out with GCASH or cash on delivery."
        path="/cart"
        robots="noindex,follow"
      />
      <div className="mx-auto mt-10 w-[92%] max-w-5xl rounded-xl bg-white p-4 shadow-lg md:p-6">
        <h1 className="mb-4 text-3xl font-bold text-[#245D1E]">Your Cart</h1>
        {items.length === 0 ? (
          <p className="py-10 text-center text-stone-600">Your cart is empty.</p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left">
                <thead>
                  <tr className="bg-[#35872c] text-white">
                    <th className="rounded-tl-md px-3 py-2 font-normal">Product</th>
                    <th className="px-3 py-2 font-normal">Quantity</th>
                    <th className="rounded-tr-md px-3 py-2 text-right font-normal">Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.CartId} className="border-b border-stone-200">
                      <td className="px-3 py-4">
                        <div className="flex gap-3">
                          <img
                            src={productImageSrc(item.ProductPhoto)}
                            alt={item.ProductName}
                            className="h-28 w-28 rounded object-cover"
                          />
                          <div>
                            <p className="font-medium">{item.ProductName}</p>
                            <p className="text-sm text-stone-500">{item.ProductDescription}</p>
                            <p className="text-sm">{formatPeso(item.ProductPrice)}</p>
                            <button type="button" className="text-sm text-red-600" onClick={() => handleRemove(item.CartId)}>
                              Remove
                            </button>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-4">
                        <input
                          type="number"
                          min={1}
                          max={item.ProductQuantity}
                          value={item.quantity}
                          onChange={(event) => handleQuantity(item.CartId, Number(event.target.value), item.ProductQuantity)}
                          className="h-8 w-16 rounded border border-stone-300 text-center"
                        />
                      </td>
                      <td className="px-3 py-4 text-right">{formatPeso(item.ProductPrice * item.quantity)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex justify-end">
              <table className="w-full max-w-xs border-t-4 border-[#35872c]">
                <tbody>
                  <tr>
                    <td className="py-2">Subtotal</td>
                    <td className="py-2 text-right">{formatPeso(total)}</td>
                  </tr>
                  <tr>
                    <td className="py-2">Discounts</td>
                    <td className="py-2 text-right">₱ 0.00</td>
                  </tr>
                  <tr>
                    <td className="py-2 font-semibold">Total</td>
                    <td className="py-2 text-right font-semibold">{formatPeso(total)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="rounded-md bg-[#35872c] px-5 py-2 font-semibold text-white"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>

      <Modal
        open={checkoutOpen}
        title="Checkout"
        wide
        onClose={() => setCheckoutOpen(false)}
        footer={
          <>
            <input readOnly value={formatPeso(total)} className="mr-auto w-40 rounded border border-stone-300 px-3 py-2 text-center" />
            <button type="button" className="rounded-md bg-[#245D1E] px-4 py-2 text-white" onClick={handlePurchase}>
              Purchase
            </button>
            <button type="button" className="rounded-md bg-red-600 px-4 py-2 text-white" onClick={() => setCheckoutOpen(false)}>
              Close
            </button>
          </>
        }
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <h3 className="mb-3 text-lg font-semibold">Contact and Shipping Information</h3>
            <label className="mb-3 block text-sm">
              Full Name
              <input readOnly value={client?.ClientFullName ?? ''} className="mt-1 w-full rounded border border-stone-300 bg-stone-100 px-3 py-2" />
            </label>
            <label className="mb-3 block text-sm">
              Email
              <input readOnly value={client?.ClientEmail ?? ''} className="mt-1 w-full rounded border border-stone-300 bg-stone-100 px-3 py-2" />
            </label>
            <label className="mb-3 block text-sm">
              Address
              <input
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder="Enter Shipping Address"
                className="mt-1 w-full rounded border border-stone-300 px-3 py-2"
              />
            </label>
            <label className="block text-sm">
              Contact Number
              <input
                type="number"
                value={contact}
                onChange={(event) => setContact(event.target.value)}
                placeholder="Enter Contact Number"
                className="mt-1 w-full rounded border border-stone-300 px-3 py-2"
              />
            </label>
          </div>
          <div>
            <h3 className="mb-3 text-lg font-semibold">Payment Method</h3>
            <label className="mb-2 flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                checked={payment === 'GCASH'}
                onChange={() => {
                  setPayment('GCASH');
                  setNotice(GCASH_NOTICE);
                }}
              />
              GCASH
            </label>
            <label className="mb-4 flex items-center gap-2">
              <input
                type="radio"
                name="payment"
                checked={payment === 'Cash On Delivery'}
                onChange={() => {
                  setPayment('Cash On Delivery');
                  setNotice(COD_NOTICE);
                }}
              />
              Cash On Delivery
            </label>
            <label className="block text-sm">
              Payment Notice
              <textarea readOnly value={notice} rows={8} className="mt-1 w-full resize-none rounded border border-stone-300 bg-stone-50 px-3 py-2" />
            </label>
          </div>
        </div>
      </Modal>
    </StorefrontShell>
  );
}
