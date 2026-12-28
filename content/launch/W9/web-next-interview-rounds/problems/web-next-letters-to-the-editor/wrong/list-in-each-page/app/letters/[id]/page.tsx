import { notFound } from "next/navigation";
import { LetterHeading } from "@/components/letter-heading";
import { getLetter } from "@/lib/letters";
import { LettersBeside } from "@/components/letters-beside";
import styles from "@/components/letters.module.css";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const letter = await getLetter((await params).id);
  return { title: `${letter?.title ?? "No such letter"} | Nadipur Today` };
}

export default async function LetterPage({ params }: Props) {
  const letter = await getLetter((await params).id);
  if (!letter) notFound();
  return (
    <LettersBeside>
      <article className={styles.letter}>
        <LetterHeading title={letter.title} />
        <p className="soft">{`${letter.date}, ${letter.ward}`}</p>
        {letter.text.map((part) => (
          <p key={part}>{part}</p>
        ))}
        <p className={styles.writer}>{letter.writer}</p>
      </article>
    </LettersBeside>
  );
}
