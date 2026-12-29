// This is the file you change. server.js calls it for every request.
import { FIRST, NEXT } from "./steps.js"; // a parcel begins with FIRST; NEXT[state] is the list of states that may follow

export class Parcels {
  constructor({ store }) {
    this.store = store; // await store.add(scan) and await store.of(parcel)
  }

  // POST /scans. `scan` is { scan, parcel, state, place, at }. Gives { parcel, state } or { error }.
  async take(scan) {
    await this.store.add(scan);
    return { parcel: scan.parcel, state: scan.state };
  }

  // GET /parcels/:id. Gives { parcel, state, history, refused } or { error }.
  async page(parcel) {
    const scans = await this.store.of(parcel);
    return {
      parcel,
      state: scans.at(-1)?.state ?? null,
      history: scans.map(({ state, place, at }) => ({ state, place, at })),
      refused: [],
    };
  }
}
