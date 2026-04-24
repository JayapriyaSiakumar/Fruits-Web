import EmptyState from "../components/EmptyState";

export default function NotFoundPage() {
  return (
    <section className="container-px py-14">
      <EmptyState
        title="Page not found"
        message="The page you are looking for does not exist."
        actionText="Back to home"
        actionTo="/"
      />
    </section>
  );
}
