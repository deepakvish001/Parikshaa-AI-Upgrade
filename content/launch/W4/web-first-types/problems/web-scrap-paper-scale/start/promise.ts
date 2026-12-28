// Only for the compiler: nothing here runs on the page, and you need not read it.
// If a line here is red, read the words in the error: they say what a function must give.
import type { heavy, isFull, total } from "./weigh";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;

export const one: Holds<Same<ReturnType<typeof total>, number>, "total must give a number"> = "ok";
export const two: Holds<Same<ReturnType<typeof heavy>, number>, "heavy must give a number"> = "ok";
export const three: Holds<Same<ReturnType<typeof isFull>, boolean>, "isFull must give true or false"> = "ok";
