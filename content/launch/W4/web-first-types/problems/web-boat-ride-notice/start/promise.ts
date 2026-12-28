// Only for the compiler: nothing here runs on the page, and you need not read it.
// If a line here is red, read the words in the error: they say what notice.ts lost.
import type { bagPrice, place, ridePrice, ridesOn } from "./notice";

type IsAny<T> = 0 extends 1 & T ? true : false;
type Is<T, Kind> = IsAny<T> extends true ? false : [T] extends [Kind] ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;

export const one: Holds<Is<typeof place, string>, "place must be a string"> = "ok";
export const two: Holds<Is<typeof ridePrice, number>, "ridePrice must be a number"> = "ok";
export const three: Holds<Is<typeof bagPrice, number>, "bagPrice must be a number"> = "ok";
export const four: Holds<Is<typeof ridesOn, boolean>, "ridesOn must be a boolean"> = "ok";
