"use client";

import Link from "next/link";
import { useState } from "react";

// Uses /public/logo.png when present; falls back to a styled wordmark.
export default function Logo() {
  const [imgOk, setImgOk] = useState(true);

  return (
    <Link href="/" className="flex flex-col items-center leading-none">
      {imgOk ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/logo.png"
          alt="Ethnicka"
          className="h-11 w-auto object-contain"
          onError={() => setImgOk(false)}
        />
      ) : (
        <>
          <span className="font-serif text-[2.35rem] italic leading-none tracking-tight text-maroon">
            ethnicka
          </span>
          <span className="mt-1 text-[8px] uppercase tracking-[0.4em] text-maroon/70">
            by katav traders
          </span>
        </>
      )}
    </Link>
  );
}
