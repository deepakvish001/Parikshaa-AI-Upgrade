// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import { floors, residents } from "./data";
import { after } from "./after";

const person = after(residents, residents[0]);
const floor = after(floors, 2);

// People went in, so a person comes out. Numbers went in, so a number comes out.
export const room: number | undefined = person?.room;
export const oneUp: number = (floor ?? 0) + 1;

// @ts-expect-error The list may be empty, so `person` may be missing. Ask first.
export const name: string = person.name;

// @ts-expect-error A resident has no `floor`.
export const wrongField = person?.floor;

// @ts-expect-error The floors are numbers, so a text cannot be the one before.
after(floors, "Ground floor");
