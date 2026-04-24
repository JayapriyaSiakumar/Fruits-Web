export default function QuantityInput({ value, onDecrease, onIncrease }) {
  return (
    <div className="inline-flex items-center rounded-full border border-orange-200 bg-orange-50">
      <button
        type="button"
        onClick={onDecrease}
        className="px-3 py-1 text-lg font-semibold text-charcoal transition hover:text-primary"
        aria-label="Decrease quantity"
      >
        -
      </button>
      <span className="min-w-8 text-center text-sm font-semibold">{value}</span>
      <button
        type="button"
        onClick={onIncrease}
        className="px-3 py-1 text-lg font-semibold text-charcoal transition hover:text-primary"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  );
}
