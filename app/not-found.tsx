import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-content flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <span className="text-6xl font-bold text-accent">404</span>
      <h1 className="mt-4 text-2xl font-bold text-foreground">
        Pagina nu a fost găsită
      </h1>
      <p className="mt-2 max-w-md text-muted">
        Se pare că pagina căutată nu există sau a fost mutată.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full bg-accent px-6 py-3 font-semibold text-white transition-colors duration-200 hover:bg-accent-hover"
      >
        Înapoi acasă
      </Link>
    </section>
  );
}
