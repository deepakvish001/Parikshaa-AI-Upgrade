import { Image } from "lucide-react";
import type { ConsoleClient } from "../api.ts";
import type { ContentCan } from "./content-kit.tsx";
import { EmptyState } from "./kit.tsx";

/**
 * The picture library (P28): pictures for lessons and problems, each with its words for a screen reader. Shown once pictures are set up on the server.
 * TP1 S0c's stub, a lazy chunk of its own (Practice.tsx); lane L7 builds it, keeping these props.
 */
export function MediaLibrary(_props: { readonly client: ConsoleClient; readonly can: ContentCan }) {
  return (
    <section className="card" aria-label="Picture library">
      <EmptyState icon={Image}>The picture library opens soon.</EmptyState>
    </section>
  );
}
