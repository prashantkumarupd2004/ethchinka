"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    // Frontend-only for now; wire to a real list provider later.
    setDone(true);
    setEmail("");
  };

  return (
    <section className="bg-charcoal py-20 text-ivory">
      <div className="wrap flex flex-col items-center text-center">
        <p className="text-[11px] uppercase tracking-[0.35em] text-champagne">
          Join the house
        </p>
        <h2 className="mt-4 max-w-2xl font-serif text-3xl font-normal leading-[1.15] tracking-tight md:text-[2.5rem]">
          Be first to the drop
        </h2>
        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-ivory/70">
          Early access to new arrivals, private sales and styling notes — straight
          to your inbox.
        </p>

        {done ? (
          <p className="mt-8 text-[14px] tracking-wide text-champagne">
            Thank you — you&rsquo;re on the list.
          </p>
        ) : (
          <form
            onSubmit={submit}
            className="mt-8 flex w-full max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full flex-1 border border-ivory/25 bg-transparent px-5 py-3.5 text-[13px] tracking-wide text-ivory placeholder:text-ivory/40 focus:border-champagne focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 bg-champagne px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-charcoal transition-colors hover:bg-bronze hover:text-white"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="mt-4 text-[11px] tracking-wide text-ivory/40">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
