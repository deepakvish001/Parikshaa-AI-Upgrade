const RATES = {
  near: { first: 40, next: 15 },
  far: { first: 70, next: 30 },
};

export function chargedKilos(grams) {
  return Math.ceil(grams / 1000);
}

export function zoneOf(from, to) {
  return from.slice(0, 2) === to.slice(0, 2) ? "near" : "far";
}

export function charge(kilos, zone) {
  const { first, next } = RATES[zone];
  return first + (kilos - 1) * next;
}

export function labelsFor(kilos, fragile) {
  const labels = [];
  if (fragile) labels.push("FRAGILE");
  if (kilos > 20) labels.push("TWO PEOPLE");
  return labels;
}

export function book({ from, to, grams, fragile = false }) {
  if (!Number.isInteger(grams) || grams <= 0) {
    throw Object.assign(new Error(`Weight not possible: ${grams}`), { code: "BAD_WEIGHT" });
  }
  const zone = zoneOf(from, to);
  const kilos = chargedKilos(grams);
  return { zone, kilos, rupees: charge(kilos, zone), labels: labelsFor(kilos, fragile) };
}
