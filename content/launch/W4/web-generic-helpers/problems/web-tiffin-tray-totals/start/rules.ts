// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import { START, type Spice } from "./order";
import { createStore } from "./store";

const order = createStore(START);
const lamp = createStore({ on: false, room: "Kitchen" });

// What you read, and what a listener is given, has the type of the start value.
export const spice: Spice = order.read().spice;
export const letters: number = lamp.read().room.length;
export const stop: () => void = lamp.listen((now) => console.log(now.room.length, now.on));

// One field, a few, or none.
order.change({ sweet: true });
order.change({ tiffins: 2, spice: "hot" });
lamp.change({});

// @ts-expect-error The field is `rotis`, not `roti`.
order.change({ roti: 6 });

// @ts-expect-error A number of rotis is not a text.
order.change({ rotis: "6" });

// @ts-expect-error There is no such spice.
order.change({ spice: "extra hot" });

// @ts-expect-error A lamp has no tiffins: each store knows its own state.
lamp.change({ tiffins: 2 });

// @ts-expect-error The order has no `price`.
order.read().price;

// @ts-expect-error A listener is given the lamp, and a lamp has no `sweet`.
lamp.listen((now) => console.log(now.sweet));
