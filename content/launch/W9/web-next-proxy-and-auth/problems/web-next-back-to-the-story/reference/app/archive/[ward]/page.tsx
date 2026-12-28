import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { readArchive } from "@/lib/archive";
import { currentPerson } from "@/lib/person";

interface Props {
  params: Promise<{ ward: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ArchivePage({ params, searchParams }: Props) {
  const { ward } = await params;
  const query = await searchParams;

  const person = await currentPerson();
  if (!person) {
    const search = new URLSearchParams();
    for (const [name, value] of Object.entries(query)) {
      for (const one of [value ?? []].flat()) search.append(name, one);
    }
    const here = `/archive/${ward}${search.size > 0 ? `?${search}` : ""}`;
    redirect(`/sign-in?next=${encodeURIComponent(here)}`);
  }

  const year = String(query.year ?? "2004");
  const page = Math.max(1, Math.trunc(Number(query.page ?? 1)) || 1);
  const archive = await readArchive(ward, year, page);
  if (!archive) notFound();
  return (
    <main>
      <p className="ward">From the archive</p>
      <h1>{`${archive.name}, ${year}`}</h1>
      {archive.stories.length === 0 && <p>No story here.</p>}
      <ul className="stories">
        {archive.stories.map((story) => (
          <li key={story.title}>
            <p className="ward">{story.date}</p>
            <h2>{story.title}</h2>
            <p>{story.lead}</p>
          </li>
        ))}
      </ul>
      <nav className="pages" aria-label="Pages">
        <span>{`Page ${page} of ${archive.pages}`}</span>
        {page > 1 && <Link href={`/archive/${ward}?year=${year}&page=${page - 1}`}>Back a page</Link>}
        {page < archive.pages && <Link href={`/archive/${ward}?year=${year}&page=${page + 1}`}>Next page</Link>}
      </nav>
    </main>
  );
}
