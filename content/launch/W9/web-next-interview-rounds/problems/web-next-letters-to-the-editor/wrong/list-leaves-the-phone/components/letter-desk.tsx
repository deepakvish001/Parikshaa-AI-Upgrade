"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import styles from "@/components/letters.module.css";

const narrow = () => matchMedia("(width < 700px)");
function watchWidth(tell: () => void) {
  const query = narrow();
  query.addEventListener("change", tell);
  return () => query.removeEventListener("change", tell);
}

/** The list and one thing beside it. A narrow screen shows one of the two: which one, the address says. */
export function LetterDesk({ list, children }: { list: ReactNode; children: ReactNode }) {
  const { id } = useParams<{ id?: string }>();
  const phone = useSyncExternalStore(watchWidth, () => narrow().matches, () => false);
  return (
    <div className={`${styles.desk} ${id ? styles.reading : styles.choosing}`}>
      {!(phone && id) && <div className={styles.listSide}>{list}</div>}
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
