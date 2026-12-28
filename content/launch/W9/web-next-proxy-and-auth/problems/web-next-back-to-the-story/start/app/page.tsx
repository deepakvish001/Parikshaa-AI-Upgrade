import Image from "next/image";
import Link from "next/link";

const finds = [
  { ward: "Ghat", title: "The first ferry after the flood", when: "August 1998", href: "/archive/ghat?year=1998&page=2" },
  { ward: "Ghat", title: "Who painted the old pillar blue?", when: "March 2004", href: "/archive/ghat?year=2004" },
  { ward: "Tekdi", title: "A telescope for the hill", when: "February 2004", href: "/archive/tekdi" },
];

export default function FrontPage() {
  return (
    <main>
      <article className="lead">
        <Image src="/photos/river-ghat.svg" alt="The river ghat with its steps and two boats" width={1200} height={800} loading="eager" />
        <div>
          <p className="ward">Ghat</p>
          <h1>The river, forty years in our pages</h1>
          <p>The old papers are open to every reader who signs in. Start with one of these.</p>
        </div>
      </article>
      <h2>From the archive</h2>
      <ul className="cards">
        {finds.map((find) => (
          <li className="card" key={find.href}>
            <p className="ward">{find.ward}</p>
            <h3>
              <Link href={find.href}>{find.title}</Link>
            </h3>
            <p>{find.when}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
