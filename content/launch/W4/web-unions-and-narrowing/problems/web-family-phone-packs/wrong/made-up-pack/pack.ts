import type { Member, Pack } from "./members";

/** What the card says about one person's pack. */
export function packText(member: Member): string {
  const pack = (member.pack ?? {}) as Pack;
  return `GB left: ${pack.gbLeft ?? "not known"}, days left: ${pack.daysLeft ?? "not known"}`;
}
