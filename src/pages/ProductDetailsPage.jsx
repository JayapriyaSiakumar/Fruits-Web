import { Link, useParams } from "react-router-dom";
import EmptyState from "../components/EmptyState";
import { useCart } from "../context/CartContext";
import { products } from "../data/products";

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <section className="container-px py-14">
        <EmptyState
          title="Product not found"
          message="This fruit product may have been removed or is unavailable."
          actionText="Back to products"
          actionTo="/products"
        />
      </section>
    );
  }

  return (
    <section className="container-px py-14">
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="surface-card overflow-hidden">
          <img src={product.image} alt={product.name} className="h-full min-h-96 w-full object-cover" />
        </div>
        <div className="surface-card p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-leaf">{product.category}</p>
          <h1 className="mt-2 text-3xl font-bold text-charcoal">{product.name}</h1>
          <p className="mt-4 text-slate-600">{product.description}</p>
          <p className="mt-6 text-3xl font-extrabold text-primary">${product.price.toFixed(2)}</p>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="mt-8 w-full rounded-full bg-leaf px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 sm:w-auto"
          >
            Add to Cart
          </button>
          <div className="mt-6">
            <Link to="/products" className="text-sm font-medium text-primary hover:underline">
              ← Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
