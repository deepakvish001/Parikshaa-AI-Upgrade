import type { Door } from "./door";

// Only for the compiler: nothing here runs on the page.
// If the last line is red, read the words in the error.
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type Read<T> = { -readonly [K in keyof T]: T[K] };
type Asked = { house: string; name: string; floor?: number; landmark?: string };

export const doorShape: Holds<Same<Read<Door>, Read<Asked>>, "floor and landmark may be missing, house and name may not"> = "ok";
