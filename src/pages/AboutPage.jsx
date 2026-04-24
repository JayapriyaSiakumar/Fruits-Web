import SectionHeading from "../components/SectionHeading";

const values = [
  "We source fruits from trusted farms that prioritize quality and sustainability.",
  "Our recipes keep ingredient lists simple and flavors naturally vibrant.",
  "Each batch is crafted to support healthier everyday routines.",
];

export default function AboutPage() {
  return (
    <section className="container-px py-14">
      <SectionHeading
        eyebrow="About FruitVerse"
        title="A premium brand inspired by nature's freshest gifts"
        description="We started FruitVerse to make fruit-based nutrition more delicious, transparent, and accessible."
      />
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <article className="surface-card p-8">
          <h3 className="text-xl font-bold text-charcoal">Our Story</h3>
          <p className="mt-3 text-slate-600">
            FruitVerse began with a simple mission: transform high-quality fruits into products that feel indulgent while still wholesome.
            We blend modern food craftsmanship with traditional fruit preservation methods to produce juices, jams, dried fruits, and smoothies
            that people trust.
          </p>
        </article>
        <article className="surface-card p-8">
          <h3 className="text-xl font-bold text-charcoal">Health Benefits</h3>
          <ul className="mt-4 space-y-3 text-slate-600">
            {values.map((value) => (
              <li key={value} className="flex gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-leaf" />
                <span>{value}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
