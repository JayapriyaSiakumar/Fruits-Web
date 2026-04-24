import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="group surface-card overflow-hidden transition duration-300 hover:-translate-y-1">
      <Link to={`/products/${product.id}`} className="block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </Link>
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-wide text-leaf">{product.category}</p>
        <Link to={`/products/${product.id}`} className="mt-2 block text-lg font-semibold text-charcoal">
          {product.name}
        </Link>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-base font-bold text-primary">${product.price.toFixed(2)}</p>
          <span className="text-sm text-amber-600">{"★".repeat(Math.round(product.rating))}</span>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="mt-4 w-full rounded-full bg-leaf px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
