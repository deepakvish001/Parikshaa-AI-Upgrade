import Link from "next/link";
import { AdCard } from "@/components/ad-card";
import { AdForm } from "@/components/ad-form";
import { getAds, wards, type Ad } from "@/lib/ads";

const PAGE_SIZE = 6;

const newest = (a: Ad, b: Ad) => b.date.localeCompare(a.date);
const orders = new Map([
  ["newest", newest],
  ["cheapest", (a: Ad, b: Ad) => a.price - b.price || newest(a, b)],
  ["dearest", (a: Ad, b: Ad) => b.price - a.price || newest(a, b)],
]);

type Query = Record<string, string | string[] | undefined>;

/** What the address asks for, with every strange value turned into one that we know. */
function readQuery(query: Query) {
  const first = (name: string) => [query[name] ?? ""].flat()[0];
  const ward = first("ward");
  const sort = first("sort");
  const page = Number(first("page"));
  return {
    q: first("q").trim(),
    ward: wards.some(({ slug }) => slug === ward) ? ward : "",
    sort: orders.has(sort) ? sort : "newest",
    page: Number.isInteger(page) && page > 0 ? page : 1,
  };
}

export default async function AdsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const { q, ward, sort, page: asked } = readQuery(await searchParams);

  const words = q.toLowerCase();
  const found = (await getAds())
    .filter((ad) => (ward === "" || ad.ward === ward) && `${ad.title}\n${ad.text}`.toLowerCase().includes(words))
    .sort(orders.get(sort));

  const pages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  const page = Math.min(asked, pages);
  const linkTo = (n: number) => `/ads?${new URLSearchParams({ q, ward, sort, page: String(n) })}`;

  return (
    <main>
      <h1>Small ads</h1>
      <AdForm q={q} ward={ward} sort={sort} page={page} />
      <p className="count">{found.length === 0 ? "No ads found" : found.length === 1 ? "1 ad" : `${found.length} ads`}</p>
      {found.length > 0 && (
        <ul className="ads">
          {found.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((ad) => (
            <AdCard key={ad.id} ad={ad} />
          ))}
        </ul>
      )}
      {pages > 1 && (
        <nav className="pages" aria-label="Pages">
          {page > 1 && <Link href={linkTo(page - 1)}>Previous page</Link>}
          <span>{`Page ${page} of ${pages}`}</span>
          {page < pages && <Link href={linkTo(page + 1)}>Next page</Link>}
        </nav>
      )}
    </main>
  );
}
