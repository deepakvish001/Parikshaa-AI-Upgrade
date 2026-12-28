// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import { rates } from "./rates";
import { makeSlip, services } from "./slip";
import type { Garment, Service } from "./slip";

type Same<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

// Every garment of the rate list, and nothing else.
export const everyGarment: Same<Garment, keyof typeof rates> = true;
// The list knows its three names, not just "some texts", and a Service is one of them.
export const three: 3 = services.length;
export const everyService: Same<Service, (typeof services)[number]> = true;

export const amount: number = makeSlip([{ garment: "sweater", pieces: 1 }], "iron")[0].amount;

// @ts-expect-error A misspelt garment has no rate.
makeSlip([{ garment: "swetter", pieces: 1 }], "wash");
// @ts-expect-error The shop does not dry-clean.
makeSlip([{ garment: "saree", pieces: 1 }], "dry-clean");
