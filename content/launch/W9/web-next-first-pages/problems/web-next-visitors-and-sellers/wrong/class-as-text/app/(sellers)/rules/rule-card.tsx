import type { ReactNode } from "react";
import "./rule-card.module.css";

export default function RuleCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="card">
      <h2>{title}</h2>
      <p>{children}</p>
    </article>
  );
}
