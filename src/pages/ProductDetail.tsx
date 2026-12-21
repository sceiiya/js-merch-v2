import { Link, useParams } from 'react-router';
import StorefrontShell from '../components/StorefrontShell';
import PageMeta from '../seo/PageMeta';
import { DEFAULT_OG_IMAGE, absoluteUrl } from '../seo/site';
import { addToCart, getClientAuth, getProductById } from '../store';
import { formatPeso, productImageSrc } from '../utils/format';

function productOgImage(photo: string): string {
  const src = productImageSrc(photo);
  if (src.startsWith('data:')) return DEFAULT_OG_IMAGE;
  return absoluteUrl(src);
}

export default function ProductDetail() {
  const { productId } = useParams();
  const auth = getClientAuth();
  const id = Number(productId);
  const product = Number.isFinite(id) ? getProductById(id) : undefined;
  const path = `/product/${productId ?? ''}`;

  function handleAdd() {
    if (!auth.client || !product || product.DateArchived !== null) return;
    addToCart(auth.client.ClientId, product);
    alert('Added to cart!');
  }

  if (!product || product.DateArchived !== null) {
    return (
      <StorefrontShell>
        <PageMeta
          title="Product not found"
          description="This JS Merch product is unavailable. Browse the catalog for developer apparel and gear."
          path={path}
          robots="noindex,follow"
        />
        <div className="mx-auto max-w-3xl px-4 py-12">
          <h1 className="mb-3 text-3xl font-bold text-[#245D1E]">Product not found</h1>
          <p className="mb-6 text-stone-800">The item you requested is not in the current catalog.</p>
          <Link to="/" className="font-semibold text-[#245D1E] underline">
            Back to catalog
          </Link>
        </div>
      </StorefrontShell>
    );
  }

  return (
    <StorefrontShell>
      <PageMeta
        title={product.ProductName}
        description={`${product.ProductName}: ${product.ProductDescription}. ${formatPeso(product.ProductPrice)} at JS Merch, the developer apparel and gear store.`}
        path={`/product/${product.ProductId}`}
        type="product"
        image={productOgImage(product.ProductPhoto)}
      />
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-2">
        <img
          src={productImageSrc(product.ProductPhoto)}
          alt={product.ProductName}
          className="aspect-square w-full rounded-2xl bg-[#fffbf2] object-cover shadow-md"
        />
        <div>
          <p className="mb-2 text-sm uppercase tracking-wide text-stone-600">{product.ProductCode}</p>
          <h1 className="mb-3 text-3xl font-bold text-[#245D1E]">{product.ProductName}</h1>
          <p className="mb-4 text-stone-800">{product.ProductDescription}</p>
          <p className="mb-2 text-2xl font-bold text-[#245D1E]">{formatPeso(product.ProductPrice)}</p>
          <p className="mb-6 text-sm text-stone-600">{product.ProductQuantity} pieces in stock.</p>
          <button
            type="button"
            onClick={handleAdd}
            className="w-full rounded-md bg-[#245D1E] py-3 text-sm font-semibold text-white hover:bg-[#348d2a] md:w-auto md:px-8"
          >
            Add to Cart
          </button>
          <p className="mt-6">
            <Link to="/" className="font-semibold text-[#245D1E] underline">
              Back to catalog
            </Link>
          </p>
        </div>
      </div>
    </StorefrontShell>
  );
}
