// Only for the compiler: nothing here runs on the page.
// If a line here is red, read the words in the error.
import type { longest, split } from "./record";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;

export const flight: Holds<Same<Readonly<ReturnType<typeof longest>>, readonly [string, number]>, "longest must give a text, then a number"> = "ok";
export const time: Holds<Same<Readonly<ReturnType<typeof split>>, readonly [number, number]>, "split must give two numbers"> = "ok";
