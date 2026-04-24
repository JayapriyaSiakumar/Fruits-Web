import EmptyState from "../components/EmptyState";
import QuantityInput from "../components/QuantityInput";
import SectionHeading from "../components/SectionHeading";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart();

  return (
    <section className="container-px py-14">
      <SectionHeading
        eyebrow="Your Basket"
        title="Shopping Cart"
        description="Review selected fruit products and adjust quantities before checkout."
      />

      {items.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            title="Your cart is empty"
            message="Add your favorite juices, jams, smoothies, and dry fruits."
            actionText="Browse products"
            actionTo="/products"
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-4">
            {items.map((item) => (
              <article key={item.id} className="surface-card flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
                <img src={item.image} alt={item.name} className="h-24 w-full rounded-xl object-cover sm:w-28" />
                <div className="flex-1">
                  <h3 className="font-semibold text-charcoal">{item.name}</h3>
                  <p className="text-sm text-slate-500">{item.category}</p>
                  <p className="mt-1 text-sm font-bold text-primary">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  <QuantityInput
                    value={item.quantity}
                    onDecrease={() => updateQuantity(item.id, item.quantity - 1)}
                    onIncrease={() => updateQuantity(item.id, item.quantity + 1)}
                  />
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.id)}
                    className="text-sm font-medium text-red-500 transition hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
          <aside className="surface-card h-fit p-6">
            <h3 className="text-lg font-bold text-charcoal">Order Summary</h3>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
              <span>Subtotal</span>
              <span className="font-semibold text-charcoal">${subtotal.toFixed(2)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
              <span>Delivery</span>
              <span className="font-semibold text-charcoal">$3.00</span>
            </div>
            <div className="mt-4 border-t border-orange-100 pt-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-charcoal">Total</span>
                <span className="text-xl font-extrabold text-primary">${(subtotal + 3).toFixed(2)}</span>
              </div>
            </div>
            <button className="mt-6 w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600">
              Proceed to Checkout
            </button>
            <button
              type="button"
              onClick={clearCart}
              className="mt-3 w-full rounded-full border border-orange-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:text-primary"
            >
              Clear Cart
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
