import type { ReactNode } from "react";
import styles from "./rule-card.module.css";

export default function RuleCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className={styles.card}>
      <h2>{title}</h2>
      <p>{children}</p>
    </article>
  );
}
