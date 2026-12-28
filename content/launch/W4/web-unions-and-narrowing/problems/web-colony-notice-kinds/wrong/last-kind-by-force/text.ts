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
    default: {
      const { title, newDay } = notice as { title: string; newDay?: string };
      return newDay ? `${title}: moved to ${newDay}` : `${title}: put off, no new day yet`;
    }
  }
}
