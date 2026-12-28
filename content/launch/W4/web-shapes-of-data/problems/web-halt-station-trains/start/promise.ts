import type { Train } from "./train";
import type { trains } from "./trains";

// Only for the compiler: nothing here runs on the page.
// If the last line is red, read the words in the error.
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;

export const listIsTyped: Holds<Same<typeof trains, Train[]>, "trains must stay a Train[]"> = "ok";
