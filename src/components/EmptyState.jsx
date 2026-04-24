import { Link } from "react-router-dom";

export default function EmptyState({ title, message, actionText, actionTo }) {
  return (
    <div className="surface-card p-8 text-center">
      <h3 className="text-xl font-semibold text-charcoal">{title}</h3>
      <p className="mt-2 text-slate-600">{message}</p>
      {actionText && actionTo && (
        <Link
          to={actionTo}
          className="mt-6 inline-flex rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:scale-105 hover:bg-orange-600"
        >
          {actionText}
        </Link>
      )}
    </div>
  );
}
