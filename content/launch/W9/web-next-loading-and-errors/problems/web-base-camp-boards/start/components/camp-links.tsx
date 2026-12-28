import Link from "next/link";

export function CampLinks() {
  return (
    <nav className="camp-links" aria-label="Camp">
      <Link href="/camp">Camp</Link>
      <Link href="/camp/teams">Teams</Link>
    </nav>
  );
}
