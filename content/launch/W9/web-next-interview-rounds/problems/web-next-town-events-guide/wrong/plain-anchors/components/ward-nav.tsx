"use client";

import { usePathname } from "next/navigation";
import { wards } from "@/lib/events";

const links = [{ href: "/", name: "All events" }, ...wards.map((ward) => ({ href: `/wards/${ward.slug}`, name: ward.name }))];

export function WardNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Wards">
      {links.map(({ href, name }) => (
        <a key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
          {name}
        </a>
      ))}
    </nav>
  );
}
