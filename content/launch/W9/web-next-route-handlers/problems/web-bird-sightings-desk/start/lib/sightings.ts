/** What a walker sends in. */
export interface NewSighting {
  bird: string;
  count: number;
}

export interface Sighting extends NewSighting {
  id: number;
}

// Kept on globalThis: the page and the route are built apart, and each would have a list of its own.
const shared = globalThis as typeof globalThis & { sightings?: Sighting[] };
const sightings: Sighting[] = (shared.sightings ??= [
  { id: 1, bird: "Himalayan monal", count: 2 },
  { id: 2, bird: "Whistling thrush", count: 1 },
]);

export const allSightings = (): Sighting[] => [...sightings];

export function addSighting(sighting: NewSighting): Sighting {
  const added = { id: sightings.length + 1, ...sighting };
  sightings.push(added);
  return added;
}
