import type { Steps } from "./steps";
import type { Trail } from "./types";

// Only for the compiler: nothing here runs on the page.
// If a line below is red, read the words in the error.
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type Numbers = Steps<number>;

export const now: Holds<Same<Pick<Numbers, "now">, { readonly now: number }>, "now must be a T that is only read"> = "ok";
export const put: Holds<Same<Parameters<Numbers["put"]>[0], number>, "put must take a T"> = "ok";
export const closed: Holds<Same<Exclude<keyof Numbers, keyof Trail<number>>, never>, "something else can be seen from outside: make it private"> = "ok";
