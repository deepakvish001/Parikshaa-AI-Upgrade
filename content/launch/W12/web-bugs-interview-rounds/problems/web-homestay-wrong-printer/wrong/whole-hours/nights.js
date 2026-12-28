const CHECK_OUT = minutes("11:00");

function minutes(time) {
  const [hours, rest] = time.split(":").map(Number);
  return hours * 60 + rest;
}

function dayAfter(day) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

function leftLate(stay) {
  return stay.leftAt !== null && Number(stay.leftAt.split(":")[0]) > 11;
}

// The nights a guest pays for, each by the date of its evening.
export function nightsOf(stay) {
  const nights = [stay.in];
  if (stay.out === stay.in) return nights;
  for (let day = dayAfter(stay.in); day < stay.out; day = dayAfter(day)) nights.push(day);
  if (leftLate(stay)) nights.push(stay.out);
  return nights;
}
