import Link from "next/link";

export default function NotFound() {
  return (
    <section className="green-panel !rounded-none flex min-h-screen items-center justify-center pt-20">
      <div className="relative text-center text-white">
        <p className="text-7xl font-semibold tracking-tight">404</p>
        <h1 className="mt-4 text-2xl font-semibold">This page doesn&apos;t exist.</h1>
        <p className="mt-2 text-sm text-white/70">
          The link may be broken, or the page may have moved.
        </p>
        <Link href="/" className="btn-lime mt-8">
          Back to home
        </Link>
      </div>
    </section>
  );
}
