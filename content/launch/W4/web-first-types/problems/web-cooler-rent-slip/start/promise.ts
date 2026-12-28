// Only for the compiler: nothing here runs on the page, and you need not read it.
// If a line here is red, read the words in the error: they say what slip must take or give.
import type { slip } from "./slip";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type Takes = Parameters<typeof slip>;

export const one: Holds<Same<Takes[0], string>, "name must be a string"> = "ok";
export const two: Holds<Same<Takes[1], number>, "days must be a number"> = "ok";
export const three: Holds<Same<Takes[2], number | undefined>, "off must be a number that may be left out"> = "ok";
export const four: Holds<Same<Takes[3], string | undefined>, "note must be a string that may be left out"> = "ok";
export const five: Holds<Same<ReturnType<typeof slip>, string>, "slip must give a string"> = "ok";
