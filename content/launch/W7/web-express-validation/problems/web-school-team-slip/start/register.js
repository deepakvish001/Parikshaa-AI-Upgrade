// The meet's register of teams, kept in memory.
const teams = [];

/** Saves a slip, gives it the next id and returns the saved team. */
export function add(slip) {
  const team = { id: teams.length + 1, ...slip };
  teams.push(team);
  return team;
}

export function all() {
  return teams;
}
