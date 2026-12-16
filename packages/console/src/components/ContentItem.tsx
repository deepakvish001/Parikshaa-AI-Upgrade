import { FileText } from "lucide-react";
import type { ConsoleClient } from "../api.ts";
import type { ContentCan } from "./content-kit.tsx";
import type { ContentRef } from "./Content.tsx";
import { EmptyState } from "./kit.tsx";

/**
 * One content item (P26): its English and Hinglish, its versions, and the way to edit it.
 * TP1 S0c's stub, a lazy chunk of its own (Practice.tsx); lane L6 builds it, keeping these props.
 */
export function ContentItem(_props: { readonly client: ConsoleClient; readonly can: ContentCan; readonly item: ContentRef; readonly onEdit: () => void; readonly onBack: () => void }) {
  return (
    <section className="card" aria-label="Content item">
      <EmptyState icon={FileText}>This item's page opens soon.</EmptyState>
    </section>
  );
}
