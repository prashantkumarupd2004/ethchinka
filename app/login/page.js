"use client";

import Link from "next/link";
import { useState } from "react";

function GoogleIcon({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5c-6.4 0-11.5-5.1-11.5-11.5S17.6 12.5 24 12.5c3 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6.5 29.1 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12.5 24 12.5c3 0 5.6 1.1 7.6 2.9l5.7-5.7C33.6 6.5 29.1 4.5 24 4.5 16.3 4.5 9.7 8.9 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 43.5c5.2 0 9.6-2 13-5.2l-6.2-5.1c-1.9 1.4-4.3 2.3-6.8 2.3-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.6 39 16.2 43.5 24 43.5z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.2 5.5l6.2 5.1C41 35.9 43.5 30.5 43.5 24c0-1.2-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleGoogle = () => {
    // Placeholder — wire up to real Google OAuth (e.g. NextAuth) later.
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-5 pt-24">
      <div className="w-full max-w-md rounded-2xl border border-charcoal/10 bg-cream p-8 shadow-[0_30px_60px_-40px_rgba(28,26,23,0.55)] sm:p-10">
        <div className="mb-8 text-center">
          <span className="font-serif text-3xl italic tracking-tight text-maroon">
            ethnicka
          </span>
          <p className="mt-3 text-sm text-mocha">
            Sign in to continue to your account
          </p>
        </div>

        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-full border border-charcoal/15 bg-white px-6 py-3.5 text-sm font-medium text-charcoal transition hover:border-charcoal/30 hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
        >
          <GoogleIcon />
          {loading ? "Connecting…" : "Continue with Google"}
        </button>

        <div className="my-7 flex items-center gap-4 text-[11px] uppercase tracking-[0.25em] text-charcoal/40">
          <span className="h-px flex-1 bg-charcoal/10" />
          or
          <span className="h-px flex-1 bg-charcoal/10" />
        </div>

        <Link
          href="/shop"
          className="block w-full rounded-full bg-charcoal px-6 py-3.5 text-center text-sm font-medium text-ivory transition hover:bg-charcoal/90"
        >
          Continue as guest
        </Link>

        <p className="mt-8 text-center text-xs leading-relaxed text-mocha">
          By continuing you agree to our{" "}
          <Link href="#" className="text-maroon underline-offset-2 hover:underline">
            Terms
          </Link>{" "}
          &{" "}
          <Link href="#" className="text-maroon underline-offset-2 hover:underline">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
