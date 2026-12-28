export interface Team {
  name: string;
  points: number;
  /** Where the page shows the points. */
  place: string;
}

const kaveri: Team = { name: "Kaveri", points: 0, place: "#kaveri .points" };
const narmada: Team = { name: "Narmada", points: 0, place: "#narmada .points" };
const keys = new Map<string, Team>([["a", kaveri], ["s", kaveri], ["k", narmada], ["l", narmada]]);

/** Whose key this is. The keys are small letters: a, s, k, l. */
export function teamOf(key: string): Team | undefined {
  return keys.get(key);
}

/** One point more for this team, on the page too. */
export function addPoint(team: Team): void {
  team.points += 1;
  show(team.place, String(team.points));
}

/** Puts a text into the yellow line. */
export function say(text: string): void {
  show("#said", text);
}

function show(place: string, text: string): void {
  const element = document.querySelector(place);
  if (element !== null) element.textContent = text;
}
