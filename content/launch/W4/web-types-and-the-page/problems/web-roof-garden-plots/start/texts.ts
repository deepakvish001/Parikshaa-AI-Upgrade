/** Square metres that one family may have. */
export const LIMIT = 12;

/** The names of the chosen plots, in the order of the map, and their area together. */
export function chosenText(names: string[], area: number): string {
  const plots = names.length === 0 ? "No plot chosen" : `${names.join(", ")}: ${area} m²`;
  return `${plots}, ${LIMIT - area} m² left.`;
}

/** The plot does not fit into what is left. */
export function tooBigText(name: string, area: number, left: number): string {
  return `${name} has ${area} m², only ${left} m² left.`;
}

export function takenText(name: string): string {
  return `${name} is taken.`;
}
