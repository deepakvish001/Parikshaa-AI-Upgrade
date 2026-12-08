import { Suspense, lazy } from "react";
import { Trophy } from "lucide-react";
import type { ConsoleClient } from "../api.ts";
import { EmptyState } from "./kit.tsx";

/** The downloads center is opened by few, so it loads when opened (CONTEST.md §6.8). */
const ContestDownloads = lazy(() => import("./ContestDownloads.tsx").then((m) => ({ default: m.ContestDownloads })));

/**
 * The console's Contests section (docs/learn/CONTEST.md §3.3 A1): a placeholder from lane C0b, so the section, its
 * permission and its chunk are in place. Lane C4 builds the list, the wizard, the live wall and review here, on
 * `new ContestApi(client)` (contest-api.ts), made in this chunk so the console's entry does not carry it.
 */
export function ContestsPanel(_props: { client: ConsoleClient }) {
  return (
    <section aria-label="Contests">
      <EmptyState icon={Trophy}>
        Proctored coding contests are being built. Here you will set one up, watch it live, review what proctoring recorded, and download every detail.
      </EmptyState>
      <Suspense fallback={null}>
        <ContestDownloads />
      </Suspense>
    </section>
  );
}
