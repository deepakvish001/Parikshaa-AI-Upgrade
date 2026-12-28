import type { Member } from "./members";

/** What the card says about one person's pack. */
export function packText(member: Member): string {
  if (!member.pack) return "GB left: not known, days left: not known";
  return `GB left: ${member.pack.gbLeft}, days left: ${member.pack.daysLeft}`;
}
