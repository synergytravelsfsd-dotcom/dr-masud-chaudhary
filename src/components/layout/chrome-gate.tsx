"use client";

import { usePathname } from "next/navigation";

/** Hides marketing chrome on wallet-scoped profile surfaces. */
export function ChromeGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/masud-chaudhary" || pathname.startsWith("/masud-chaudhary/")) {
    return null;
  }
  return <>{children}</>;
}
