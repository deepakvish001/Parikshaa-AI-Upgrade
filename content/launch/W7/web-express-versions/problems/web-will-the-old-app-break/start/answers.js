// What we send for a row of the office. The apps were written after api.json.
export function tripAnswer(id, row) {
  return { id, route: row.route, fare: row.fare, ac: row.ac === 1, stops: row.stops };
}

export function stopAnswer(row) {
  return { name: row.name, notice: row.notice, buses: row.buses };
}
