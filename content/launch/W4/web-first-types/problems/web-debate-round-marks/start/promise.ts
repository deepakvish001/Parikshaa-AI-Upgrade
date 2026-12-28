// Only for the compiler: nothing here runs on the page.
// If a line here is red, read the words in the error.
import type { lineUp, opening } from "./round";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;

export const marks: Holds<Same<typeof opening, number[]>, "opening must be a list of numbers"> = "ok";
export const names: Holds<Same<Readonly<Parameters<typeof lineUp>[0]>, readonly string[]>, "lineUp must take a list of texts"> = "ok";
