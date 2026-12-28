// Only for the compiler: nothing here runs on the page.
// If a line here is red, read the words in the error.
import type { Sweet } from "./slips";
import type { Counts, sweetCost } from "./votes";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type AnyDish = Same<string, Extract<keyof Counts, string>>;
type Votes = Same<Exclude<Counts[keyof Counts], undefined>, number>;

export const dishes: Holds<AnyDish, "Counts must take any text as a dish"> = "ok";
export const numbers: Holds<Votes, "Counts must hold a number for each dish"> = "ok";
export const sweets: Holds<Same<(typeof sweetCost)[Sweet], number>, "sweetCost must hold a number for each of the three sweets"> = "ok";
