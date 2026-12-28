"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/workshops", label: "Workshops" },
  { href: "/workshops-for-schools", label: "For schools" },
  { href: "/food", label: "Food court" },
];

export function SiteMenu() {
  const pathname = usePathname();
  return (
    <nav className="site-nav" aria-label="Site">
      {links.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={(href === "/" ? pathname === "/" : pathname.startsWith(href)) ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
