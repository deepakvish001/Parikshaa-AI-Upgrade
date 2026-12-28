// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import type { Day, Session, Slot } from "./hall";
import { ask, freeSlots, plan } from "./week";
import type { SlotKey } from "./week";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

// A key is a day, a space and a slot: 14 names in all.
export const everyKey: Same<SlotKey, `${Day} ${Slot}`> = true;
// No name in the plan is wrong, and each value is a session or "closed".
export const noWrongName: Same<Exclude<keyof typeof plan, SlotKey>, never> = true;
export const values: Partial<Record<SlotKey, Session | "closed">> = plan;

// The plan still knows what stands in each place, without a test.
export const sunday: "closed" = plan["Sun evening"];
export const mats: number = plan["Thu morning"].mats;
// @ts-expect-error Nothing is planned here, and the plan knows it.
plan["Tue evening"];

// @ts-expect-error A misspelt day.
ask("Thr morning");
// @ts-expect-error The hall has no noon.
ask("Sat noon");
// @ts-expect-error A free slot is one of the 14 names, not any text.
freeSlots().push("Someday");
