// What we send for a row of the office. The apps were written after api.json.
export function tripAnswer(id, row) {
  return { id, route: row.route, fare: Number(row.fare), ac: row.ac === 1, stops: row.stops };
}

export function stopAnswer(row) {
  const answer = { name: row.name, buses: row.buses };
  // No notice: the field is left out. null is not a text.
  if (row.notice !== null) answer.notice = row.notice;
  return answer;
}
