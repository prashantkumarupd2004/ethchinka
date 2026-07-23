"use client";

import Link from "next/link";
import { useState } from "react";

const cols = [
  {
    title: "Shop",
    links: [
      { label: "New Arrivals", href: "/shop?tag=new" },
      { label: "Women", href: "/shop" },
      { label: "Men", href: "/shop" },
      { label: "Collections", href: "/shop" },
      { label: "The Sale", href: "/shop?tag=trending" },
    ],
  },
  {
    title: "Client Care",
    links: [
      { label: "Shipping & Delivery", href: "#" },
      { label: "Returns & Exchange", href: "#" },
      { label: "Size Guide", href: "#" },
      { label: "Track Your Order", href: "#" },
      { label: "Contact Us", href: "#" },
    ],
  },
  {
    title: "The House",
    links: [
      { label: "Our Story", href: "#" },
      { label: "Craftsmanship", href: "#" },
      { label: "Journal", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Stores", href: "#" },
    ],
  },
];

function Social({ label, href, children }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/25 text-ivory/70 transition hover:border-bronze hover:text-bronze"
    >
      <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="currentColor" aria-hidden="true">
        {children}
      </svg>
    </Link>
  );
}

export default function Footer() {
  const [open, setOpen] = useState(null);

  return (
    <footer className="bg-charcoal text-ivory/75">
      {/* newsletter band */}
      <div className="border-b border-ivory/10">
        <div className="mx-auto grid w-full max-w-[1360px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:items-center lg:px-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.35em] text-bronze">
              The Aaravaa Circle
            </p>
            <h3 className="mt-4 font-serif text-3xl font-normal leading-tight text-ivory md:text-4xl">
              Receive first access to new
              <br className="hidden sm:block" /> collections & private events.
            </h3>
          </div>
          <form className="md:justify-self-end md:w-full md:max-w-md">
            <label htmlFor="footer-email" className="sr-only">
              Email address
            </label>
            <div className="flex items-center border-b border-ivory/30 focus-within:border-bronze">
              <input
                id="footer-email"
                type="email"
                required
                placeholder="Enter your email"
                className="flex-1 bg-transparent py-3 text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
              />
              <button
                type="submit"
                className="group flex items-center gap-2 py-3 pl-4 text-[11px] uppercase tracking-[0.2em] text-ivory transition hover:text-bronze"
              >
                Subscribe
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <polyline points="14 6 20 12 14 18" />
                </svg>
              </button>
            </div>
            <p className="mt-3 text-[11px] text-ivory/40">
              By subscribing you agree to our Privacy Policy.
            </p>
          </form>
        </div>
      </div>

      {/* desktop columns */}
      <div className="mx-auto hidden w-full max-w-[1360px] grid-cols-12 gap-10 px-5 py-16 sm:px-8 md:grid lg:px-12">
        <div className="col-span-4">
          <span className="font-serif text-2xl tracking-[0.35em] text-ivory">AARAVAA</span>
          <p className="mt-1 text-[9px] tracking-[0.45em] text-ivory/50">· EST. 2020 ·</p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
            Luxury Indian couture, thoughtfully designed and beautifully crafted
            — for every moment that matters.
          </p>
          <div className="mt-6 flex gap-3">
            <Social label="Instagram" href="#">
              <path d="M12 2.2c3.2 0 3.6 0 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.25.07 1.62.07 4.79s0 3.54-.07 4.79c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.25.06-1.62.07-4.85.07s-3.6 0-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.21 15.54 2.2 15.17 2.2 12s0-3.54.07-4.79c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.4 2.21 8.8 2.2 12 2.2Zm0 3.06A4.94 4.94 0 1 1 7.06 12 4.94 4.94 0 0 1 12 7.06Zm0 8.15A3.21 3.21 0 1 0 8.79 12 3.21 3.21 0 0 0 12 15.21Zm6.29-8.35a1.15 1.15 0 1 1-1.15-1.15 1.15 1.15 0 0 1 1.15 1.15Z" />
            </Social>
            <Social label="Pinterest" href="#">
              <path d="M12 2a10 10 0 0 0-3.65 19.31c-.09-.78-.17-1.98.03-2.83.18-.77 1.17-4.9 1.17-4.9s-.3-.6-.3-1.48c0-1.39.8-2.42 1.8-2.42.85 0 1.26.64 1.26 1.4 0 .86-.54 2.14-.83 3.33-.24.99.5 1.8 1.48 1.8 1.78 0 3.14-1.87 3.14-4.57 0-2.39-1.72-4.06-4.17-4.06-2.84 0-4.51 2.13-4.51 4.33 0 .86.33 1.78.74 2.28.08.1.09.19.07.29-.08.32-.25 1-.28 1.14-.05.2-.16.24-.36.15-1.35-.63-2.19-2.6-2.19-4.19 0-3.41 2.48-6.54 7.14-6.54 3.75 0 6.66 2.67 6.66 6.24 0 3.73-2.35 6.73-5.61 6.73-1.1 0-2.13-.57-2.48-1.24l-.68 2.57c-.24.94-.9 2.12-1.34 2.84A10 10 0 1 0 12 2Z" />
            </Social>
            <Social label="Facebook" href="#">
              <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
            </Social>
            <Social label="YouTube" href="#">
              <path d="M23 12s0-3.2-.4-4.72a2.51 2.51 0 0 0-1.77-1.78C19.31 5.1 12 5.1 12 5.1s-7.31 0-8.83.4A2.51 2.51 0 0 0 1.4 7.28C1 8.8 1 12 1 12s0 3.2.4 4.72a2.51 2.51 0 0 0 1.77 1.78c1.52.4 8.83.4 8.83.4s7.31 0 8.83-.4a2.51 2.51 0 0 0 1.77-1.78C23 15.2 23 12 23 12Zm-13.2 3.02V8.98L15.5 12Z" />
            </Social>
          </div>
        </div>

        {cols.map((c) => (
          <div key={c.title} className="col-span-2 lg:col-span-2">
            <h4 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory">
              {c.title}
            </h4>
            <ul className="space-y-3">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="link-underline text-sm text-ivory/60 hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* mobile accordions */}
      <div className="md:hidden">
        <div className="px-5 pt-12 pb-6">
          <span className="font-serif text-2xl tracking-[0.3em] text-ivory">AARAVAA</span>
          <p className="mt-4 text-sm leading-relaxed text-ivory/60">
            Luxury Indian couture — thoughtfully designed, beautifully crafted.
          </p>
        </div>
        {cols.map((c, idx) => (
          <div key={c.title} className="border-t border-ivory/10">
            <button
              onClick={() => setOpen(open === idx ? null : idx)}
              className="flex w-full items-center justify-between px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.15em] text-ivory"
            >
              {c.title}
              <span className="text-lg text-bronze">{open === idx ? "−" : "+"}</span>
            </button>
            {open === idx && (
              <ul className="space-y-3 px-5 pb-5">
                {c.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-ivory/60">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      {/* payment + bottom bar */}
      <div className="border-t border-ivory/10">
        <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-5 px-5 py-7 sm:px-8 lg:px-12 md:flex-row md:items-center md:justify-between">
          <p className="text-[11px] uppercase tracking-[0.18em] text-ivory/45">
            © {new Date().getFullYear()} Aaravaa. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {["VISA", "MASTERCARD", "AMEX", "UPI", "COD"].map((m) => (
              <span
                key={m}
                className="rounded border border-ivory/20 px-2.5 py-1 text-[9px] font-semibold tracking-wider text-ivory/60"
              >
                {m}
              </span>
            ))}
          </div>
          <div className="flex gap-5 text-[11px] uppercase tracking-[0.15em] text-ivory/45">
            <Link href="#" className="hover:text-ivory">Privacy</Link>
            <Link href="#" className="hover:text-ivory">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
