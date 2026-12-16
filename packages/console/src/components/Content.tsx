import { Files } from "lucide-react";
import type { ConsoleClient } from "../api.ts";
import type { ContentCan } from "./content-kit.tsx";
import { EmptyState } from "./kit.tsx";

/** A content item's address in the content manager: its namespace (`dsa`, `sql`, `lesson`, `mcq`) and slug. */
export interface ContentRef {
  readonly ns: string;
  readonly slug: string;
}

/**
 * The content manager (P17): every lesson, problem and question the site has, with its languages, its draft and what learners see.
 * TP1 S0c's stub, a lazy chunk of its own (Practice.tsx); lane L6 builds it, keeping these props.
 */
export function Content(_props: {
  readonly client: ConsoleClient;
  readonly can: ContentCan;
  /** Open an item's page. */
  readonly onOpen: (item: ContentRef) => void;
  /** Start a new item: its editor with nothing in it. */
  readonly onNew: () => void;
}) {
  return (
    <section className="card" aria-label="Content">
      <EmptyState icon={Files}>The content manager opens soon: every lesson and problem, its draft and what learners see.</EmptyState>
    </section>
  );
}
