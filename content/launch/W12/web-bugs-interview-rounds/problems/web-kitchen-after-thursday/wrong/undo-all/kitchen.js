const ROTIS_EACH = 4;
const RICE_GRAMS_EACH = 120;

function countPeople(groups) {
  let sum = 0;
  for (const group of groups) sum += group.people;
  return sum;
}

// Rice is taken from the store in bags of half a kilo.
function riceKg(people) {
  return Math.ceil((people * RICE_GRAMS_EACH) / 500) / 2;
}

// The cook's sheet: what to make, and the groups with the largest first, for the long tables.
export function sheetOf(sitting) {
  const groups = sitting.bookings
    .map((booking) => ({ token: booking.token, name: booking.name, people: booking.people }))
    .sort((a, b) => b.people - a.people);
  const people = countPeople(groups);

  return {
    sitting: sitting.name,
    people,
    rotis: people * ROTIS_EACH,
    riceKg: riceKg(people),
    groups,
  };
}
