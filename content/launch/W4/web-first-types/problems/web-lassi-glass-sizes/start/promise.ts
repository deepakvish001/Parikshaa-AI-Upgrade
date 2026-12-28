// Only for the compiler: nothing here runs on the page.
// If a line here is red, read the words in the error.
import type { onTop, price, Size, Taste } from "./sizes";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;

export const sizes: Holds<Same<Size, "small" | "medium" | "large">, "Size must allow small, medium and large, and nothing else"> = "ok";
export const tastes: Holds<Same<Taste, "plain" | "sweet" | "salted">, "Taste must allow plain, sweet and salted, and nothing else"> = "ok";
export const priceTakes: Holds<Same<Parameters<typeof price>[0], Size>, "price must take a Size"> = "ok";
export const onTopTakes: Holds<Same<Parameters<typeof onTop>[0], Taste>, "onTop must take a Taste"> = "ok";
