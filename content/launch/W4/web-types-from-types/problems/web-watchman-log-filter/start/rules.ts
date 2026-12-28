// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import { dayLog } from "./data";
import type { Entry } from "./data";
import { gateKnown, ofKind } from "./log";
import type { FilterKind } from "./log";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

// Every kind of the log but the watchman's own notes.
export const everyKind: Same<FilterKind | "note", Entry["kind"]> = true;
// @ts-expect-error Notes cannot be picked.
ofKind(dayLog, "note");
// @ts-expect-error A misspelt kind.
ofKind(dayLog, "vehical");

// The kind that goes in decides the fields that come out.
export const plate: string = ofKind(dayLog, "vehicle")[0].plate;
export const visitor: string = ofKind(dayLog, "visitor")[0].name;
export const parcel: string = ofKind(dayLog, "delivery")[0].parcel;
// @ts-expect-error A visitor has no plate.
ofKind(dayLog, "visitor")[0].plate;

const known = gateKnown(ofKind(dayLog, "vehicle"));
export const gate: number = known[0].gate;
export const itsPlate: string = known[0].plate;
// @ts-expect-error A known gate is a number, not a text.
export const notText: string = known[0].gate;
