import type { dearestFirst, express, Piece, total } from "./bundle";

// Only for the compiler: nothing here runs on the page.
// If a line below is red, read the words in the error.
type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type Fixed = { readonly name: string; readonly count: number; readonly rate: number };
type Taken<F extends (pieces: never) => unknown> = Parameters<F>[0];

export const fields: Holds<Same<Piece, Fixed>, "each field of Piece must be readonly"> = "ok";
export const one: Holds<Same<Taken<typeof express>, readonly Piece[]>, "express must take a readonly list"> = "ok";
export const two: Holds<Same<Taken<typeof dearestFirst>, readonly Piece[]>, "dearestFirst must take a readonly list"> = "ok";
export const three: Holds<Same<Taken<typeof total>, readonly Piece[]>, "total must take a readonly list"> = "ok";
