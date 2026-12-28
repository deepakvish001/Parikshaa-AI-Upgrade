const ROTIS_EACH = 4;
const RICE_GRAMS_EACH = 120;

const countPeople = (groups) => groups.reduce((sum, group) => sum + group.people, 0);

// Rice is taken from the store in bags of half a kilo.
function riceKg(people) {
  return Math.ceil((people * RICE_GRAMS_EACH) / 500) / 2;
}

// The cook's sheet: what to make, and the groups with the largest first, for the long tables.
export function sheetOf(sitting) {
  const groups = sitting.bookings
    .sort((a, b) => b.people - a.people)
    .map(({ token, name, people }) => ({ token, name, people }));
  const people = countPeople(groups);

  return {
    sitting: sitting.name,
    people,
    rotis: people * ROTIS_EACH,
    riceKg: riceKg(people),
    groups,
  };
}
