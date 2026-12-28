import Link from "next/link";
import { notFound } from "next/navigation";
import { readDraft } from "@/lib/draft-store";
import { findDraft } from "@/lib/drafts";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const draft = await readDraft((await params).id);
  return { title: draft ? `${draft.title} | Nadipur Today` : "No such draft | Nadipur Today" };
}

export default async function DraftPage({ params }: Props) {
  const draft = await findDraft((await params).id);
  if (!draft) notFound();
  return (
    <article>
      <h1>{draft.title}</h1>
      <p className="note">Not finished. Please do not pass it on.</p>
      <p>{draft.text}</p>
      <Link href="/drafts">All my drafts</Link>
    </article>
  );
}
