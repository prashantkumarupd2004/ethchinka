import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-clay">404</p>
      <h1 className="mt-3 section-title">This page slipped away</h1>
      <p className="mt-3 text-mocha">
        The page you&apos;re looking for doesn&apos;t exist — but plenty of good
        things still do.
      </p>
      <Link href="/shop" className="btn-primary mt-8">
        Back to shopping
      </Link>
    </div>
  );
}
