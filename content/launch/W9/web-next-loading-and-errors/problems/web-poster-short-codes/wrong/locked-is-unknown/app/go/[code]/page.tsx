import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { trekOfCode } from "@/lib/codes";

type Found = { ok: true; slug: string | null } | { ok: false };

async function lookUp(code: string): Promise<Found> {
  try {
    return { ok: true, slug: await trekOfCode(code.toUpperCase()) };
  } catch (error) {
    console.error(error);
    return { ok: true, slug: null };
  }
}

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const found = await lookUp(code);

  if (!found.ok) {
    return (
      <main>
        <h1>The code book is locked away</h1>
        <p>Please try again a little later.</p>
        <Link href="/treks">See all treks</Link>
      </main>
    );
  }
  if (found.slug === null) notFound();
  redirect(`/treks/${found.slug}`);
}
