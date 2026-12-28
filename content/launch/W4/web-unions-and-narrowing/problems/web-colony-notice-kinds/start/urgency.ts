import type { Notice } from "./notices";

/** Where a notice hangs: 1 is the top of the board. */
export function urgency(notice: Notice): number {
  switch (notice.kind) {
    case "repair":
      return 2;
    case "meeting":
      return 3;
    default:
      return 4;
  }
}
