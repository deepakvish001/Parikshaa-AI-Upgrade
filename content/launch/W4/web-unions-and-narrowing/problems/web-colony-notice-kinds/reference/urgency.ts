import { unreachable } from "./guard";
import type { Notice } from "./notices";

/** Where a notice hangs: 1 is the top of the board. */
export function urgency(notice: Notice): number {
  switch (notice.kind) {
    case "postponed":
      return 1;
    case "repair":
      return 2;
    case "meeting":
      return 3;
    case "dues":
      return 4;
    default:
      return unreachable(notice);
  }
}
