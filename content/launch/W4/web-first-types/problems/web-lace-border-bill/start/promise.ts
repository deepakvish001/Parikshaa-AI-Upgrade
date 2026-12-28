// Only for the compiler: nothing here runs on the page, and you need not read it.
// If a line here is red, read the words in the error: they say what bill.ts must promise.
import type { cost, line } from "./bill";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type Cost = typeof cost;
type Line = typeof line;

export const costGives: Holds<Same<ReturnType<Cost>, number>, "cost must give a number"> = "ok";
export const costTakes: Holds<Same<Parameters<Cost>, [metres: number, rate: number]>, "cost must take two numbers"> = "ok";
export const lineGives: Holds<Same<ReturnType<Line>, string>, "line must give a string"> = "ok";
export const lineTakes: Holds<Same<Parameters<Line>, [name: string, metres: number]>, "line must take a string and a number"> = "ok";
