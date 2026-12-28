// The visitors' registers of 2019 to 2025: one stamp for each visit.
const FIRST = 2019;
const LAST = 2025;
const READERS = 400;

// Made up for this exercise: the same year always has the same stamps.
function stampsOf(year) {
  const stamps = [];
  let seed = year;
  for (let i = 0; i < 20_000 + (year % 7) * 100; i += 1) {
    seed = (Math.imul(seed, 1_103_515_245) + 12_345) & 0x7fffffff;
    stamps.push({ reader: (seed >> 8) % READERS, day: (seed >> 16) % 365 });
  }
  return stamps;
}

// How many visits a year had, and how many pairs of them are the same reader
// within a week. It holds every stamp against every other: that takes its time.
export function countVisits(year) {
  if (!(year >= FIRST && year <= LAST)) throw new Error(`No register for ${year}`);
  const stamps = stampsOf(year);
  let cameBack = 0;
  for (let a = 0; a < stamps.length; a += 1) {
    for (let b = a + 1; b < stamps.length; b += 1) {
      if (stamps[a].reader === stamps[b].reader && Math.abs(stamps[a].day - stamps[b].day) <= 7) {
        cameBack += 1;
      }
    }
  }
  return { year, visits: stamps.length, cameBack };
}
