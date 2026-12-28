import type { Member } from "./members";

/** What the card says about one person's pack. */
export function packText(member: Member): string {
  const gb = member.pack?.gbLeft || "not known";
  const days = member.pack?.daysLeft || "not known";
  return `GB left: ${gb}, days left: ${days}`;
}
