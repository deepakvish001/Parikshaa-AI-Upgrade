import { notFound, redirect } from "next/navigation";
import { trekOfCode } from "@/lib/codes";

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  try {
    const slug = await trekOfCode(code);
    if (slug === null) notFound();
    redirect(`/treks/${slug}`);
  } catch {
    return (
      <main>
        <h1>The code book is locked away</h1>
        <p>Please try again a little later.</p>
      </main>
    );
  }
}
