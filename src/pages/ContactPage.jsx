import { useState } from "react";
import SectionHeading from "../components/SectionHeading";

const defaultForm = { name: "", email: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState(defaultForm);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.message) {
      setError("Please complete all fields before submitting.");
      return;
    }
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 700));
    setStatus("success");
    setForm(defaultForm);
  };

  return (
    <section className="container-px py-14">
      <SectionHeading
        eyebrow="Contact"
        title="We would love to hear from you"
        description="Questions, bulk orders, or partnership ideas? Send us a message."
      />

      <form onSubmit={handleSubmit} className="surface-card mt-8 max-w-2xl p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            Name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-orange-200 bg-white px-4 py-2.5 outline-none ring-primary/40 transition focus:ring"
              placeholder="Your name"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-2 w-full rounded-xl border border-orange-200 bg-white px-4 py-2.5 outline-none ring-primary/40 transition focus:ring"
              placeholder="you@example.com"
            />
          </label>
        </div>
        <label className="mt-5 block text-sm font-medium text-slate-700">
          Message
          <textarea
            rows="5"
            name="message"
            value={form.message}
            onChange={handleChange}
            className="mt-2 w-full rounded-xl border border-orange-200 bg-white px-4 py-2.5 outline-none ring-primary/40 transition focus:ring"
            placeholder="How can we help?"
          />
        </label>

        {error && <p className="mt-4 text-sm font-medium text-red-600">{error}</p>}
        {status === "success" && <p className="mt-4 text-sm font-medium text-leaf">Message sent successfully!</p>}

        <button
          type="submit"
          disabled={status === "loading"}
          className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "loading" ? "Sending..." : "Send Message"}
        </button>
      </form>
    </section>
  );
}
