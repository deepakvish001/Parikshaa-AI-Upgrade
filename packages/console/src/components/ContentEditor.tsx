import { lazy, Suspense } from "react";
import { PencilLine } from "lucide-react";
import type { ConsoleClient } from "../api.ts";
import type { ContentRef } from "./Content.tsx";
import type { ContentCan } from "./content-kit.tsx";
import { EmptyState } from "./kit.tsx";

// The form view of an item (P29a-lite: extras, a lesson's sections, MCQs), a chunk of its own: the JSON view does not need it.
const ContentForm = lazy(() => import("./ContentForm.tsx").then((m) => ({ default: m.ContentForm })));

/**
 * An item's editor (P29a-lite): its JSON in English and Hinglish, checked as it is typed, saved as a draft. `item`
 * null is a new one. TP1 S0c's stub, a lazy chunk of its own (Practice.tsx), with the form view a further chunk;
 * lanes L6 (JSON) and L7 (form) build it, keeping these props.
 */
export function ContentEditor({
  item,
}: {
  readonly client: ConsoleClient;
  readonly can: ContentCan;
  readonly item: ContentRef | null;
  /** Leave the editor: with the item saved (a new one's address once it has one), or null for nothing saved. */
  readonly onDone: (saved: ContentRef | null) => void;
}) {
  return (
    <section className="card" aria-label="Content editor">
      <EmptyState icon={PencilLine}>The editor opens soon.</EmptyState>
      <Suspense fallback={null}>
        <ContentForm item={item} />
      </Suspense>
    </section>
  );
}
