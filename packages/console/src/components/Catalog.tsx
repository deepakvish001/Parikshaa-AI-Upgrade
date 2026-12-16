import { Network } from "lucide-react";
import type { ConsoleClient } from "../api.ts";
import type { ContentCan } from "./content-kit.tsx";
import { EmptyState } from "./kit.tsx";

/**
 * Learn's catalog (migration 0099): hubs, roadmaps, courses and sheets, their sections and items, built and ordered here and published to Learn.
 * TP1 S0c's stub, a lazy chunk of its own (Practice.tsx); lane L1 builds it, keeping these props.
 */
export function Catalog(_props: { readonly client: ConsoleClient; readonly can: ContentCan }) {
  return (
    <section className="card" aria-label="Catalog">
      <EmptyState icon={Network}>The catalog builder opens soon: hubs, roadmaps, courses and sheets, built and ordered here.</EmptyState>
    </section>
  );
}
