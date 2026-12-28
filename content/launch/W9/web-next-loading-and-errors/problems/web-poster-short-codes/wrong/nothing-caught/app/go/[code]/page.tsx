import { notFound, redirect } from "next/navigation";
import { trekOfCode } from "@/lib/codes";

export default async function Page({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const slug = await trekOfCode(code.toUpperCase());
  if (slug === null) notFound();
  redirect(`/treks/${slug}`);
}
