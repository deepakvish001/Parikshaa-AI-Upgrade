import type { PoolCard } from "./card";

// Only for the compiler: nothing here runs on the page.
// If a line below is red, read the words in the error.
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type Shown = "holder" | "left" | "used" | "use" | "topUp";

export const closed: Holds<Same<Exclude<keyof PoolCard, Shown>, never>, "something else can be seen from outside: make it private"> = "ok";
export const holder: Holds<Same<Pick<PoolCard, "holder">, { readonly holder: string }>, "holder can be changed from outside"> = "ok";
export const left: Holds<Same<Pick<PoolCard, "left">, { readonly left: number }>, "left can be changed from outside"> = "ok";
export const used: Holds<Same<Pick<PoolCard, "used">, { readonly used: number }>, "used can be changed from outside"> = "ok";
export const read: Holds<Same<ReturnType<typeof PoolCard.fromText>, PoolCard | null>, "fromText must give a PoolCard or null"> = "ok";
