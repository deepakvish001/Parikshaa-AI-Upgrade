import type { ReactNode } from "react";
import Link from "next/link";

export default function VisitorsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav className="side-nav" aria-label="For visitors">
        <Link href="/">Home</Link>
        <Link href="/stalls">Stalls</Link>
        <Link href="/booking">Sellers' side</Link>
      </nav>
      {children}
    </>
  );
}
