import type { ReactNode } from "react";
import styles from "./stall-card.module.css";

export default function StallCard({ name, children }: { name: string; children: ReactNode }) {
  return (
    <article className={styles.card}>
      <h2>{name}</h2>
      <p>{children}</p>
    </article>
  );
}
