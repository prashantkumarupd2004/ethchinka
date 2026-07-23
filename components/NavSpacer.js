"use client";

import { usePathname } from "next/navigation";

// The navbar is fixed (h-28 = 112px). The home hero sits beneath the
// transparent navbar and manages its own spacing, so we only add a matching
// spacer on inner pages to prevent content overlapping under the navbar.
export default function NavSpacer() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <div className="h-28" aria-hidden="true" />;
}
