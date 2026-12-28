import { randomInt } from "node:crypto";

/** A whole number from 0 to n - 1 that nobody can guess. A check may put known numbers in its place. */
export const randomBelow = (n) => randomInt(n);
