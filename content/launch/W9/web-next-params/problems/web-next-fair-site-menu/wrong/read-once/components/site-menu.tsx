"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/workshops", label: "Workshops" },
  { href: "/workshops-for-schools", label: "For schools" },
  { href: "/food", label: "Food court" },
];

/** Is this the page of the link, or a page below it? Every address begins with "/", so home counts only for itself. */
function isCurrent(href: string, pathname: string): boolean {
  if (pathname === href) return true;
  return href !== "/" && pathname.startsWith(`${href}/`);
}

export function SiteMenu() {
  const [pathname, setPathname] = useState("");
  useEffect(() => setPathname(window.location.pathname), []);
  return (
    <nav className="site-nav" aria-label="Site">
      {links.map(({ href, label }) => (
        <Link key={href} href={href} aria-current={isCurrent(href, pathname) ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
