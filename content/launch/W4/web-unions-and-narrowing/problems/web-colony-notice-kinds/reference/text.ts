import { unreachable } from "./guard";
import type { Notice } from "./notices";

/** What the board says about one notice. */
export function text(notice: Notice): string {
  switch (notice.kind) {
    case "meeting":
      return `${notice.title}: ${notice.day}, in ${notice.place}`;
    case "repair":
      return `${notice.title}: closed for ${notice.hours} h`;
    case "dues":
      return `${notice.title}: pay ₹${notice.amount}`;
    case "postponed":
      return notice.newDay === undefined
        ? `${notice.title}: put off, no new day yet`
        : `${notice.title}: moved to ${notice.newDay}`;
    default:
      return unreachable(notice);
  }
}
