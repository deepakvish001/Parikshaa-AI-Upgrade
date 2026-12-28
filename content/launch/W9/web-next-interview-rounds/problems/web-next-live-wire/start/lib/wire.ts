export interface Report {
  id: string;
  /** Such as "09:40". */
  time: string;
  ward: string;
  text: string;
}

export interface WirePart {
  /** At most five reports, the newest first. */
  items: Report[];
  /** Whether there are more in the direction that was asked for. */
  more: boolean;
}

const PART = 5;

const lines: [time: string, ward: string, text: string][] = [
  ["11:52", "Ghat", "The white boat of Tekdi leads at the second bend"],
  ["11:47", "Ghat", "All nine boats are past the temple steps"],
  ["11:45", "Ghat", "The race has begun"],
  ["11:38", "Ghat", "The start is moved by a quarter of an hour"],
  ["11:30", "Station Road", "Two extra trains bring visitors from the hills"],
  ["11:30", "Old Bazaar", "The sweet shops are sold out of jalebi"],
  ["11:16", "Ghat", "Life jackets are checked on every boat"],
  ["11:02", "Mill Colony", "The mill lets the early shift go at noon"],
  ["10:55", "Tekdi", "Light rain on the hill, none in the town"],
  ["10:41", "Ghat", "The oldest rower is seventy one"],
  ["10:30", "Station Road", "The bridge is closed for cars until three"],
  ["10:22", "Old Bazaar", "The school band warms up near the clock house"],
  ["10:10", "Ghat", "The river stands at two metres and forty"],
  ["09:58", "Ghat", "The first boats are in the water"],
  ["09:40", "Mill Colony", "Free tea for the rowers at Gate 2"],
  ["09:15", "Station Road", "The parking ground behind the station is full"],
  ["09:00", "Ghat", "Good morning from the river"],
];

interface WireRoom {
  reports: Report[];
  nextId: number;
}

// Kept on globalThis: Next builds pages and routes apart, and each would have a wire of its own.
const shared = globalThis as typeof globalThis & { nadipurWire?: WireRoom };
const thisMorning = (): WireRoom => ({
  reports: lines.map(([time, ward, text], index) => ({ id: `r${lines.length - index}`, time, ward, text })),
  nextId: lines.length + 1,
});
const wire = (shared.nadipurWire ??= thisMorning());

/** For trying the page: the wire as it was before anybody added a report. */
export function resetWire() {
  Object.assign(wire, thisMorning());
}

const place = (id: string) => wire.reports.findIndex((report) => report.id === id);

/** The newest reports; with `skip`, without so many from the top. */
export function readWire(skip = 0): WirePart {
  return { items: wire.reports.slice(skip, skip + PART), more: wire.reports.length > skip + PART };
}

/** The reports right below the one with this id. */
export function readBefore(id: string): WirePart {
  const at = place(id);
  return at < 0 ? { items: [], more: false } : readWire(at + 1);
}

/** The reports right above the one with this id. `more`: still newer ones stand above these. */
export function readAfter(id: string): WirePart {
  const at = Math.max(place(id), 0);
  return { items: wire.reports.slice(Math.max(at - PART, 0), at), more: at > PART };
}

/** How many reports stand above the one with this id. */
export const countAfter = (id: string) => Math.max(place(id), 0);

export function addReport(time: string, ward: string, text: string): Report {
  const report = { id: `r${wire.nextId++}`, time, ward, text };
  wire.reports.unshift(report);
  return report;
}
