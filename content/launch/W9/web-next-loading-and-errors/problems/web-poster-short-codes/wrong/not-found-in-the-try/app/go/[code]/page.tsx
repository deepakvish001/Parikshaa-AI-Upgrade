import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { trekOfCode } from "@/lib/codes";

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  let slug: string | null;
  try {
    slug = await trekOfCode(code.toUpperCase());
    if (slug === null) notFound();
  } catch {
    return (
      <main>
        <h1>The code book is locked away</h1>
        <p>Please try again a little later.</p>
        <Link href="/treks">See all treks</Link>
      </main>
    );
  }
  redirect(`/treks/${slug}`);
}
