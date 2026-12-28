import type { ReactNode } from "react";
import Link from "next/link";

export default function SellersLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav className="side-nav" aria-label="For sellers">
        <Link href="/(sellers)/booking">Book a stall</Link>
        <Link href="/(sellers)/rules">Rules</Link>
        <Link href="/">Visitors' side</Link>
      </nav>
      {children}
    </>
  );
}
