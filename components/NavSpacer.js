"use client";

import { usePathname } from "next/navigation";

// The header is fixed: announcement bar (~38px) + nav row (80px).
// The home hero sits beneath the transparent header and manages its own
// spacing, so we only add a matching spacer on inner pages.
export default function NavSpacer() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return <div className="h-[118px]" aria-hidden="true" />;
}
