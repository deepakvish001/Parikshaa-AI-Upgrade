import Link from "next/link";
import type { Letter } from "@/lib/letters";
import styles from "@/components/letters.module.css";

export function LetterList({ letters }: { letters: Letter[] }) {
  return (
    <nav aria-label="Letters" className={styles.list}>
      <label>
        Find a letter
        <input type="search" />
      </label>
      <ul>
        {letters.map((letter) => (
          <li key={letter.id}>
            <Link href={`/letters/${letter.id}`}>{letter.title}</Link>
            <small>{letter.writer}</small>
          </li>
        ))}
      </ul>
    </nav>
  );
}
