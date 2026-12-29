// This is the file you change. server.js calls it for every request.
import { FIRST, NEXT } from "./steps.js";

// The road of a parcel, worked out from all its scans. Nothing is decided when a scan comes in,
// because the scan that would explain it may still be on its way.
function road(scans) {
  const once = new Map();
  for (const scan of scans) once.set(once.size, scan);
  // The sort is stable: two scans of the same minute stay in the order in which they came.
  const inTime = [...once.values()].sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));

  let now = null;
  const history = [];
  const refused = [];
  for (const { scan, state, place, at } of inTime) {
    const allowed = now === null ? [FIRST] : NEXT[now];
    if (allowed.includes(state)) {
      history.push({ state, place, at });
      now = state;
    } else {
      refused.push({ scan, state, after: now });
    }
  }
  return { state: now, history, refused };
}

export class Parcels {
  constructor({ store }) {
    this.store = store;
    this.seen = new Set();
  }

  // POST /scans. `scan` is { scan, parcel, state, place, at }.
  async take(scan) {
    if (!Object.hasOwn(NEXT, scan.state)) return { error: "no_such_state" };
    // A scan that comes twice is written twice. The reading counts it once, so nobody has to be faster than the other.
    if (!this.seen.has(scan.scan)) {
      this.seen.add(scan.scan);
      await this.store.add(scan);
    }
    const { state } = road(await this.store.of(scan.parcel));
    return { parcel: scan.parcel, state };
  }

  // GET /parcels/:id
  async page(parcel) {
    const scans = await this.store.of(parcel);
    if (scans.length === 0) return { error: "no_such_parcel" };
    return { parcel, ...road(scans) };
  }
}
