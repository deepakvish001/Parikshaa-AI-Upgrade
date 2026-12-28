// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import { evenings } from "./data";
import { pairUp } from "./pairs";

const { tokens, cycles } = evenings.Monday;
const first = pairUp(tokens, cycles, (token, cycle) => token.colour === cycle.colour)[0];

// The left side is still a token, the right side is still a cycle, if there is one.
export const owner: string = first.left.owner;
export const slot: string | undefined = first.right?.slot;

// @ts-expect-error There may be no cycle for this token. Ask first.
export const sureSlot = first.right.slot;

// @ts-expect-error A token has no slot: the two sides are different things.
export const tokenSlot = first.left.slot;

// @ts-expect-error A cycle has no owner written on it.
export const cycleOwner = first.right?.owner;

// @ts-expect-error The function gets the left one first, then the right one, and a token has no `slot`.
pairUp(tokens, cycles, (token, cycle) => token.slot === cycle.slot);
