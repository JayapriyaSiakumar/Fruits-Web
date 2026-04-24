export default function Footer() {
  return (
    <footer className="mt-16 border-t border-orange-100 bg-white">
      <div className="container-px flex flex-col gap-2 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} FruitVerse. Crafted for healthy living.</p>
        <p className="font-medium text-slate-700">Fresh. Honest. Fruit-first.</p>
      </div>
    </footer>
  );
}
