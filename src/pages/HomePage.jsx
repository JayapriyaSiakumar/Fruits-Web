import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import SectionHeading from "../components/SectionHeading";
import { products } from "../data/products";

const benefits = [
  { title: "Naturally Nutritious", text: "Packed with vitamins, antioxidants, and fiber." },
  { title: "No Artificial Additives", text: "Clean labels and honest fruit-first ingredients." },
  { title: "Sustainably Sourced", text: "Partner farms focused on ethical cultivation." },
];

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <div>
      <section className="bg-fruit-hero">
        <div className="container-px grid gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-4 inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              Premium Fruits-Based Collection
            </p>
            <h1 className="text-4xl font-black leading-tight text-charcoal sm:text-5xl">
              Taste the vibrant power of real fruits.
            </h1>
            <p className="mt-5 max-w-xl text-base text-slate-600 sm:text-lg">
              Discover gourmet juices, small-batch jams, dried fruit blends, and smoothies crafted for modern healthy living.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Shop Products
              </Link>
              <Link
                to="/about"
                className="rounded-full border border-orange-200 bg-white px-6 py-3 text-sm font-semibold text-charcoal transition hover:border-primary hover:text-primary"
              >
                Learn Our Story
              </Link>
            </div>
          </div>
          <div className="surface-card overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1200&q=80"
              alt="Fresh fruits arranged on a table"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      </section>

      <section className="container-px py-16">
        <SectionHeading
          eyebrow="Best Sellers"
          title="Featured Products"
          description="Handpicked customer favorites from our fruits-based lineup."
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="container-px pb-16">
        <SectionHeading
          eyebrow="Why FruitVerse"
          title="Benefits of Choosing Fruit-Based Products"
          description="Designed for wellness-focused lifestyles without compromising on taste."
          align="center"
        />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article key={benefit.title} className="surface-card p-6">
              <h3 className="text-lg font-semibold text-charcoal">{benefit.title}</h3>
              <p className="mt-2 text-slate-600">{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-px pb-16">
        <div className="surface-card bg-leaf p-8 text-center text-white sm:p-10">
          <h2 className="text-2xl font-bold">Upgrade your healthy routine today</h2>
          <p className="mt-2 text-green-100">Join thousands enjoying premium fruit-based nutrition every week.</p>
          <Link
            to="/products"
            className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-leaf transition hover:bg-green-50"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
