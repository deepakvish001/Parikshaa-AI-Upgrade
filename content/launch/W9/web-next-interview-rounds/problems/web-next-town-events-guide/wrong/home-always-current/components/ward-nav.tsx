"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { wards } from "@/lib/events";

const links = [{ href: "/", name: "All events" }, ...wards.map((ward) => ({ href: `/wards/${ward.slug}`, name: ward.name }))];

export function WardNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Wards">
      {links.map(({ href, name }) => (
        <Link key={href} href={href} aria-current={pathname.startsWith(href) ? "page" : undefined}>
          {name}
        </Link>
      ))}
    </nav>
  );
}
