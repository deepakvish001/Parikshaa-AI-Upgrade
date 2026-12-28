// Only for the compiler: nothing here runs on the page.
// If a line here is red, read the words in the error.
import type { amount, readable } from "./amount";

type NotAny<T> = 0 extends 1 & T ? false : true;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;

export const readableTakes: Holds<NotAny<Parameters<typeof readable>[0]>, "readable still takes any: nothing is checked"> = "ok";
export const amountTakes: Holds<NotAny<Parameters<typeof amount>[0]>, "amount still takes any: nothing is checked"> = "ok";
export const amountGives: Holds<NotAny<ReturnType<typeof amount>>, "amount must give a number"> = "ok";
