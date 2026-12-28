// The heats of the day. The server may change a heat's status: heat.status = "running".
const heats = [
  { id: "h1", event: "100 m, girls", status: "planned" },
  { id: "h2", event: "100 m, boys", status: "running" },
  { id: "h3", event: "400 m, girls", status: "planned" },
  { id: "h4", event: "Hurdles, boys", status: "running" },
];

// The heat with this id, or undefined.
export function findHeat(id) {
  return heats.find((heat) => heat.id === id);
}
