// Only for the compiler: nothing here runs on the page.
// If a line here is red, read the words in the error.
import type { BothPass, Pass, PressPass, StaffPass } from "./passes";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Holds<Ok extends boolean, Say extends string> = Ok extends true ? "ok" : Say;
type Plain<T> = { -readonly [K in keyof T]: T[K] };
type Gate = "North" | "South" | "River";

export const pass: Holds<Same<Plain<Pass>, { name: string; gate: Gate }>, "Pass must have name and gate"> = "ok";
export const staff: Holds<Same<Plain<StaffPass>, { name: string; gate: Gate; duty: string }>, "StaffPass must have name, gate and duty"> = "ok";
export const press: Holds<Same<Plain<PressPass>, { name: string; gate: Gate; paper: string }>, "PressPass must have name, gate and paper"> = "ok";
export const both: Holds<Same<Plain<BothPass>, { name: string; gate: Gate; duty: string; paper: string }>, "BothPass must have name, gate, duty and paper"> = "ok";
