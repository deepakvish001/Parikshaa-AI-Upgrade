import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/workshops", label: "Workshops" },
  { href: "/workshops-for-schools", label: "For schools" },
  { href: "/food", label: "Food court" },
];

export function SiteMenu() {
  return (
    <nav className="site-nav" aria-label="Site">
      {links.map(({ href, label }) => (
        <Link key={href} href={href}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
