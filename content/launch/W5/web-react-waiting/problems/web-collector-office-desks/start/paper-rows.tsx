import type { Paper } from "./server";

/** Draws the papers of a desk. A paper without a date makes it throw. */
export default function PaperRows({ papers }: { papers: readonly Paper[] }) {
  return (
    <ul className="rows">
      {papers.map((paper) => (
        <li key={paper.id}>
          <details>
            <summary><span className="title">{paper.title}</span> <span className="due">{paper.due.replace("May", "May 2026")}</span></summary>
            <p>{paper.id}, asked by {paper.person}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}
