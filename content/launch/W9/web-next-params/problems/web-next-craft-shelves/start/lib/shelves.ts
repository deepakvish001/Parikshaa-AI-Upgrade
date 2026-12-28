/** A shelf holds either smaller shelves or things, never both. */
export type Shelf = { slug: string; name: string; shelves: Shelf[]; things: string[] };

const full = (slug: string, name: string, things: string[]): Shelf => ({ slug, name, shelves: [], things });
const split = (slug: string, name: string, shelves: Shelf[]): Shelf => ({ slug, name, shelves, things: [] });

/** The shelves of the first row. The others stand inside them. */
export const firstRow: Shelf[] = [
  split("bedroom", "Bedroom", [
    split("quilts", "Quilts", [
      full("godhadi", "Godhadi", ["Godhadi from Nashik, made of old sarees", "Small godhadi for a cradle"]),
      full("sujani", "Sujani", ["Sujani from Bhusura with a village scene"]),
    ]),
    full("bedsheets", "Bedsheets", ["Double bedsheet with a checked border", "Single bedsheet in rust and cream"]),
  ]),
  split("floor", "Floor", [
    split("durries", "Durries", [
      full("panja", "Panja durries", ["Panja durrie, two metres long", "Panja durrie for a doorway"]),
      full("jamakkalam", "Jamakkalam", ["Jamakkalam from Bhavani, for ten people"]),
    ]),
    full("mats", "Mats", ["Korai grass mat that rolls up"]),
  ]),
  full("kitchen", "Kitchen", ["Gamcha towel, set of three", "Runner for a table of six"]),
];
