import { useMemo, useState } from "react";
import EmptyState from "../components/EmptyState";
import LoadingSpinner from "../components/LoadingSpinner";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import { categories, products } from "../data/products";

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading] = useState(false);
  const [error] = useState("");

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return products;
    }
    return products.filter((product) => product.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="container-px py-14">
      <SectionHeading
        eyebrow="Catalog"
        title="Explore Our Products"
        description="Browse premium fruit-based products crafted for taste and nutrition."
      />

      <div className="mt-7 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              selectedCategory === category
                ? "bg-primary text-white"
                : "bg-white text-slate-700 ring-1 ring-orange-200 hover:text-primary"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {loading && <LoadingSpinner label="Loading products..." />}
      {!loading && error && (
        <EmptyState title="Unable to load products" message={error} actionText="Retry" actionTo="/products" />
      )}
      {!loading && !error && filteredProducts.length === 0 && (
        <div className="mt-8">
          <EmptyState
            title="No products found"
            message="Try another category to discover more fruit-based options."
            actionText="Show all products"
            actionTo="/products"
          />
        </div>
      )}

      {!loading && !error && filteredProducts.length > 0 && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
