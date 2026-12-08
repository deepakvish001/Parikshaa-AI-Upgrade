import { Download } from "lucide-react";
import { EmptyState } from "./kit.tsx";

/**
 * A contest's downloads center (docs/learn/CONTEST.md §3.3 A9): a placeholder from lane C0b, so the chunk and its
 * budget are in place; lanes C5a and C5b build it on ContestApi's downloads.
 */
export function ContestDownloads() {
  return (
    <EmptyState icon={Download} compact>
      Every download of a contest will be here: the board, registrations, submissions, cases, each candidate&apos;s report and the evidence.
    </EmptyState>
  );
}
