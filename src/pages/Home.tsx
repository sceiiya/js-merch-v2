import { useState } from 'react';
import ClientHeader from '../components/ClientHeader';
import { addToCart, getActiveProducts, getClientAuth } from '../store';
import { formatPeso, productImageSrc } from '../utils/format';

export default function Home() {
  const auth = getClientAuth();
  const [products, setProducts] = useState(() => getActiveProducts());

  function handleAdd(productId: number) {
    if (!auth.client) return;
    const product = products.find((item) => item.ProductId === productId);
    if (!product) return;
    addToCart(auth.client.ClientId, product);
    setProducts(getActiveProducts());
    alert('Added to cart!');
  }

  return (
    <div className="min-h-screen">
      <ClientHeader />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="mb-2 text-3xl font-bold text-[#245D1E]">WELCOME {auth.client?.ClientUsername}!</h1>
        <p className="mb-8 text-stone-800">Browse the JS Merch catalog and add items to your cart.</p>
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <article key={product.ProductId} className="overflow-hidden rounded-2xl bg-[#fffbf2] shadow-md">
              <img
                src={productImageSrc(product.ProductPhoto)}
                alt={product.ProductName}
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
              <div className="space-y-1 p-4">
                <p className="font-medium text-stone-800">{product.ProductName}</p>
                <p className="text-sm text-stone-500">{product.ProductDescription}</p>
                <p className="text-xl font-bold text-[#245D1E]">{formatPeso(product.ProductPrice)}</p>
                <p className="text-sm text-stone-500">{product.ProductQuantity} pieces in stock.</p>
                <button
                  type="button"
                  onClick={() => handleAdd(product.ProductId)}
                  className="mt-3 w-full rounded-md bg-[#245D1E] py-2 text-sm font-semibold text-white hover:bg-[#348d2a]"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
}
