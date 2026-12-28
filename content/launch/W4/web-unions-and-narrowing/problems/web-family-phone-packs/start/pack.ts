import type { Member } from "./members";

/** What the card says about one person's pack. */
export function packText(member: Member): string {
  // Not every member has a pack, and not every pack has a figure for GB.
  return `GB left: ${member.pack.gbLeft}, days left: ${member.pack.daysLeft}`;
}
