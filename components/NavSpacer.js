"use client";

import { usePathname } from "next/navigation";

// The navbar is fixed. The home hero sits beneath the transparent navbar and
// manages its own spacing, so we only add an 80px spacer on inner pages.
export default function NavSpacer() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <div className="h-20" aria-hidden="true" />;
}
