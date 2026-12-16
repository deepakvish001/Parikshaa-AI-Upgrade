import { Users } from "lucide-react";
import type { ConsoleClient } from "../api.ts";
import type { ContentCan } from "./content-kit.tsx";
import { EmptyState } from "./kit.tsx";

/**
 * Peer solutions (migration 0100): what learners listed for others, and the way to hide one. Shown while Learn's settings let learners list them.
 * Hiding and showing again is `can.review`'s (`content:review`). A moderator who cannot read Learn's settings sees the tab
 * whatever they say: the page says when listing is off (the solutions API answers 403 `off`).
 * TP1 S0c's stub, a lazy chunk of its own (Practice.tsx); lane L7 builds it, keeping these props.
 */
export function PeerSolutions(_props: { readonly client: ConsoleClient; readonly can: ContentCan }) {
  return (
    <section className="card" aria-label="Peer solutions">
      <EmptyState icon={Users}>Peer-solution moderation opens soon.</EmptyState>
    </section>
  );
}
