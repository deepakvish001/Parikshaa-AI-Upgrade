import type { Member } from "./members";

/** What the card says about one person's pack. */
export function packText(member: Member): string {
  const gb = member.pack?.gbLeft ?? 0;
  const days = member.pack?.daysLeft ?? 0;
  return `GB left: ${gb}, days left: ${days}`;
}
