import { nightsOf } from "./nights.js";
import { allRooms, allStays, rateOf } from "./stays.js";

const nightsIn = (month, stay) => nightsOf(stay).filter((day) => day.startsWith(`${month}-`));

// For each room, the evenings on which nobody else can have it.
export function calendar(month) {
  const rooms = allRooms().map(({ name }) => {
    const taken = allStays()
      .filter((stay) => stay.room === name)
      .flatMap((stay) => nightsIn(month, stay));
    return { room: name, taken: [...new Set(taken)].sort() };
  });
  return { month, rooms };
}

// Room rent only. A night belongs to the month of its evening.
export function income(month) {
  let nights = 0;
  let amount = 0;
  for (const stay of allStays()) {
    const count = nightsIn(month, stay).length;
    nights += count;
    amount += count * rateOf(stay);
  }
  return { month, nights, amount };
}
