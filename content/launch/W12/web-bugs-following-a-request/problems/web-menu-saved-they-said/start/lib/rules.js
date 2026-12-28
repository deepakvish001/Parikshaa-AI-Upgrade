const KINDS = ["Starter", "Main course", "Sweet"];
const HIGHEST_RATE = 2000;

export function problemWithRate(rate) {
  const good = Number.isInteger(rate) && rate >= 1 && rate <= HIGHEST_RATE;
  return good ? null : `The rate is a whole number from 1 to ${HIGHEST_RATE}`;
}

export function problemWithDish({ dish, kind, rate }) {
  if (typeof dish !== "string" || !dish.trim()) return "The dish needs a name";
  if (!KINDS.includes(kind)) return `The kind is one of ${KINDS.join(", ")}`;
  return problemWithRate(rate);
}
