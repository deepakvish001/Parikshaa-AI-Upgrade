"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import type { Letter } from "@/lib/letters";
import styles from "@/components/letters.module.css";

export type LetterLine = Pick<Letter, "id" | "title" | "writer">;

export function LetterList({ letters }: { letters: LetterLine[] }) {
  const params = useParams<{ id?: string }>();
  const [open, setOpen] = useState(params.id);
  const [text, setText] = useState("");
  const wanted = text.trim().toLowerCase();
  const found = letters.filter(({ title, writer }) => title.toLowerCase().includes(wanted) || writer.toLowerCase().includes(wanted));

  return (
    <nav aria-label="Letters" className={styles.list}>
      <label>
        Find a letter
        <input type="search" value={text} onChange={(event) => setText(event.target.value)} />
      </label>
      {found.length === 0 && <p>No letter found</p>}
      <ul>
        {found.map(({ id, title, writer }) => (
          <li key={id}>
            <Link href={`/letters/${id}`} onClick={() => setOpen(id)} aria-current={id === open ? "page" : undefined}>
              {title}
            </Link>
            <small>{writer}</small>
          </li>
        ))}
      </ul>
    </nav>
  );
}
