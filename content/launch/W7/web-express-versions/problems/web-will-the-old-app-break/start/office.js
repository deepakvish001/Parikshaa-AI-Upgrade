// The rows as the bus office keeps them. An old table: not every type is what one would expect.
const trips = new Map([
  ["7", { route: "AC39", fare: "55", ac: 1, stops: [{ name: "Howrah Station", minute: 0 }, { name: "Airport Gate 1", minute: 70 }] }],
]);
const stops = new Map([
  ["esplanade", { name: "Esplanade", notice: null, buses: [{ route: "AC39", kind: "ac" }, { route: "S12", kind: "non-ac" }] }],
]);

export const findTrip = (id) => trips.get(id);
export const findStop = (code) => stops.get(code);
