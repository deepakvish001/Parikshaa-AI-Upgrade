import { notFound } from "next/navigation";
import { getLetter } from "@/lib/letters";
import styles from "@/components/letters.module.css";

export default async function LetterPage({ params }: { params: Promise<{ id: string }> }) {
  const letter = await getLetter((await params).id);
  if (!letter) notFound();
  return (
    <article className={styles.letter}>
      <h2>{letter.title}</h2>
      <p className="soft">{`${letter.date}, ${letter.ward}`}</p>
      {letter.text.map((part) => (
        <p key={part}>{part}</p>
      ))}
      <p className={styles.writer}>{letter.writer}</p>
    </article>
  );
}
