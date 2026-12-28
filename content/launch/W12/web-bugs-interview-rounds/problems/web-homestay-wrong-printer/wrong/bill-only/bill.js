import { nightsOf } from "./nights.js";
import { rateOf } from "./stays.js";

export function billFor(stay) {
  const early = stay.leftAt !== null && Number(stay.leftAt.split(":")[0]) < 10;
  const dates = nightsOf(stay).filter((day) => day !== stay.out || day === stay.in || !early);
  const rate = rateOf(stay);
  const rent = dates.length * rate;
  return {
    id: stay.id,
    guest: stay.guest,
    room: stay.room,
    in: stay.in,
    out: stay.out,
    leftAt: stay.leftAt,
    nights: dates.length,
    dates,
    rate,
    rent,
    food: stay.food,
    advance: stay.advance,
    toPay: rent + stay.food - stay.advance,
  };
}
