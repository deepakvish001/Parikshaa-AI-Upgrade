// Only for the compiler: nothing here runs on the page.
// If the last line is red, read the words in the error.
import type { label, villages } from "./label";

type IsAny<T> = 0 extends 1 & T ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type Smallest = { place: { village: string; pin: string } };
type Takes<T> = IsAny<T> extends true ? false : [Smallest, T] extends [T, Smallest] ? true : false;

export const labelTakes: Holds<Takes<Parameters<typeof label>[0]>, "a Stop must ask for a place with a village and a pin, and nothing more"> = "ok";
export const villagesTakes: Holds<Takes<Parameters<typeof villages>[0][number]>, "villages must take a list of stops"> = "ok";
