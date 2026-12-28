// Read only, and never run: these lines are here for the types alone.
// A line under @ts-expect-error must be refused. If your types let it through, the comment itself becomes an error.
import { drivers, lists } from "./data";
import { groupBy, indexBy } from "./groups";

const guests = lists["Bride's side"];
const byBus = groupBy(guests, (guest) => guest.bus);
const byToken = indexBy(guests, (guest) => guest.token);

// The keys are still bus names, and the lists still hold guests.
export const allDrivers: string[] = [...byBus.keys()].map((bus) => drivers[bus]);
export const firstStop: number | null | undefined = byBus.get("Blue")?.[0].stop;
export const holder: string | undefined = byToken.get(21)?.name;

// The same two functions, for plain texts grouped by their length.
export const short: string[] | undefined = groupBy(["roti", "dal", "kheer"], (dish) => dish.length).get(3);

// @ts-expect-error There is no Green bus.
byBus.get("Green");

// @ts-expect-error A token is a number here, not a text.
byToken.get("21");

// @ts-expect-error Perhaps nobody is in the Yellow bus. Ask first.
export const sureCount = byBus.get("Yellow").length;

// @ts-expect-error A group holds many guests, not one.
export const oneName = byBus.get("Blue")?.name;

// @ts-expect-error A guest has no `seat`.
groupBy(guests, (guest) => guest.seat);
