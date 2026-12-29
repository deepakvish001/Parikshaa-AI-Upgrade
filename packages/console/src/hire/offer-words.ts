import type { TagTone } from "./hire-kit.tsx";
import type { Offer } from "./hire-api.ts";

/** An offer's words, one place for each. */

export const OFFER_STATUS: Readonly<Record<Offer["status"], readonly [string, TagTone]>> = {
  sent: ["Waiting for an answer", "info"],
  accepted: ["Accepted", "ok"],
  declined: ["Declined", "bad"],
  withdrawn: ["Withdrawn", "plain"],
  expired: ["Last day passed", "warn"],
};
export const DECLINE_REASON: Readonly<Record<string, string>> = {
  ctc: "Pay",
  another_offer: "Another offer",
  location: "Location",
  joining_date: "Joining date",
  personal: "Personal reasons",
  other: "Something else",
};
