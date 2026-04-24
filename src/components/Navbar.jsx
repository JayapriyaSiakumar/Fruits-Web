import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100 bg-white/90 backdrop-blur-md">
      <div className="container-px flex h-16 items-center justify-between">
        <NavLink to="/" className="text-xl font-extrabold tracking-tight text-charcoal">
          Fruit<span className="text-primary">Verse</span>
        </NavLink>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-sm font-medium transition hover:text-primary ${
                  isActive ? "text-primary" : "text-slate-700"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <NavLink
          to="/cart"
          className="relative inline-flex items-center rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-primary"
        >
          Cart
          {cartCount > 0 && (
            <span className="ml-2 rounded-full bg-primary px-2 py-0.5 text-xs text-white">{cartCount}</span>
          )}
        </NavLink>
      </div>
    </header>
  );
}
