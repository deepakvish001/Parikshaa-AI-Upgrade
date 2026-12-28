"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import styles from "@/components/letters.module.css";

/** The list and one thing beside it. A narrow screen shows one of the two: which one, the address says. */
export function LetterDesk({ list, children }: { list: ReactNode; children: ReactNode }) {
  const { id } = useParams<{ id?: string }>();
  return (
    <div className={`${styles.desk} ${id ? styles.reading : styles.choosing}`}>
      <div className={styles.listSide}>{list}</div>
      <div className={styles.letterSide}>
        {id && (
          <p className={styles.back}>
            <Link href="/letters">All letters</Link>
          </p>
        )}
        {children}
      </div>
    </div>
  );
}
