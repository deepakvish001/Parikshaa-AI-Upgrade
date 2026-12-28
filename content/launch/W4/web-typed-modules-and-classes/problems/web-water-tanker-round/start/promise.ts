import type { Status, statusLine, Stop } from "./desk";

// Only for the compiler: nothing here runs on the page.
// If a line below is red, read the words in the error.
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type Words = "waiting" | "coming" | "filled";

export const words: Holds<Same<Status, Words>, "Status must be a union of the three words"> = "ok";
export const inStop: Holds<Same<Stop["status"], Words>, "the status of a Stop must be a Status"> = "ok";
export const line: Holds<Same<typeof statusLine, (stop: Stop) => string>, "statusLine must take a Stop and give a string"> = "ok";
