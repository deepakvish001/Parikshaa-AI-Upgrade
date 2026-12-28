// The shop's clock is 5 hours 30 minutes ahead of UTC, all year.
const AHEAD = 5.5 * 60 * 60 * 1000;

/** The hour on the shop's clock: "2026-03-04T10:15:20+05:30" and "2026-03-04T04:45:20Z" both give "2026-03-04T10". */
export function hourOf(at) {
  return new Date(new Date(at).getTime() + AHEAD).toISOString().slice(0, 13);
}
