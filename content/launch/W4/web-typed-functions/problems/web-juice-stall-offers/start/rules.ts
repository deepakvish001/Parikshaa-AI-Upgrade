// Nothing here runs on the page. These lines only ask the compiler about your `BillRule`.
import type { BillRule } from "./bill";

export const usesAll: BillRule = (price: number, glasses: number, beforeNoon: boolean) => (beforeNoon ? price : price * glasses);
export const usesTwo: BillRule = (price, glasses) => price * glasses;
export const usesNone: BillRule = () => 50;

// @ts-expect-error A fourth argument: nobody would ever hand it over.
export const wantsMore: BillRule = (price: number, glasses: number, beforeNoon: boolean, coupon: string) => price - coupon.length;

// @ts-expect-error A bill is a number, not a text.
export const givesText: BillRule = () => "₹50";

// @ts-expect-error The third argument is true or false, so it has no toFixed.
export const wrongUse: BillRule = (price, glasses, beforeNoon) => price * Number(beforeNoon.toFixed());

// @ts-expect-error A bill cannot be worked out without the glasses and the time of day.
export const tooFew = usesTwo(20);
