import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-center justify-center px-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-neutral-500">
        404
      </p>
      <h1 className="mt-4 font-serif text-5xl text-ink">Page not found</h1>
      <p className="mt-4 max-w-md text-muted">
        The page you are looking for is not available. Head back to the catalogue.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-full bg-ink px-6 py-4 text-sm font-semibold text-white transition hover:bg-neutral-700"
      >
        Return Home
      </Link>
    </div>
  );
}
