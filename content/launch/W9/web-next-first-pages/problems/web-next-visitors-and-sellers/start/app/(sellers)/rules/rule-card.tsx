import type { ReactNode } from "react";

export default function RuleCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{children}</p>
    </article>
  );
}
